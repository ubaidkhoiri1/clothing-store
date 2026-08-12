import { db, initDatabase } from '$lib/server/db';
import { productService } from './productService';
import type { CartItem, ClothingSize, CustomerInfo, Order, OrderItemSnapshot, OrderStatus } from '$lib/types';

interface OrderRow {
	id: string;
	created_at: string;
	status: string;
	customer_full_name: string;
	customer_email: string;
	customer_phone: string | null;
	customer_address: string;
	customer_city: string;
	customer_postal_code: string;
	customer_country: string;
	customer_notes: string | null;
	subtotal: number;
	shipping_fee: number;
	discount_amount: number;
	total_amount: number;
	payment_method: string;
	estimated_delivery: string;
}

interface OrderItemRow {
	id: string;
	order_id: string;
	product_id: string;
	variant_id: string;
	product_title: string;
	product_slug: string;
	image_url: string;
	size: string;
	color: string;
	unit_price: number;
	quantity: number;
	subtotal: number;
}

export const orderService = {
	/**
	 * Server-authoritative calculation and validation of cart items
	 */
	async validateAndCalculateCart(items: CartItem[]): Promise<{
		valid: boolean;
		errors: string[];
		snapshots: OrderItemSnapshot[];
		subtotal: number;
		shippingFee: number;
		totalAmount: number;
	}> {
		await initDatabase();

		const errors: string[] = [];
		const snapshots: OrderItemSnapshot[] = [];
		let subtotal = 0;

		if (!items || items.length === 0) {
			return {
				valid: false,
				errors: ['Your cart is empty.'],
				snapshots: [],
				subtotal: 0,
				shippingFee: 0,
				totalAmount: 0
			};
		}

		for (const item of items) {
			if (!item.quantity || item.quantity <= 0) {
				errors.push(`Invalid quantity for item ${item.productId}`);
				continue;
			}

			const check = await productService.checkAvailability(item.productId, item.variantId, item.quantity);
			if (!check.valid || !check.product || !check.variant) {
				errors.push(check.message || 'Item availability check failed.');
				continue;
			}

			const unitPrice = check.product.basePrice + (check.variant.priceAdjustment ?? 0);
			const lineSubtotal = unitPrice * item.quantity;
			subtotal += lineSubtotal;

			snapshots.push({
				productId: check.product.id,
				variantId: check.variant.id,
				productTitle: check.product.title,
				productSlug: check.product.slug,
				image: check.product.images[0] || '',
				size: check.variant.size,
				color: check.variant.color,
				unitPrice,
				quantity: item.quantity,
				subtotal: lineSubtotal
			});
		}

		if (errors.length > 0) {
			return {
				valid: false,
				errors,
				snapshots: [],
				subtotal: 0,
				shippingFee: 0,
				totalAmount: 0
			};
		}

		// Shipping calculation: Free standard shipping over $100, otherwise $12 flat rate
		const shippingFee = subtotal >= 100 ? 0 : 12;
		const totalAmount = subtotal + shippingFee;

		return {
			valid: true,
			errors: [],
			snapshots,
			subtotal,
			shippingFee,
			totalAmount
		};
	},

	/**
	 * Create and persist a new order on SQLite with atomic stock deduction
	 */
	async createOrder(
		customer: CustomerInfo,
		items: CartItem[],
		paymentMethod = 'Credit / Debit Card'
	): Promise<{
		success: boolean;
		order?: Order;
		errors?: string[];
	}> {
		await initDatabase();

		// 1. Re-validate cart items against live catalog
		const calculation = await this.validateAndCalculateCart(items);
		if (!calculation.valid) {
			return { success: false, errors: calculation.errors };
		}

		// 2. Validate customer info
		if (!customer.fullName || !customer.email || !customer.address || !customer.city || !customer.country) {
			return { success: false, errors: ['Please fill in all required shipping address fields.'] };
		}

		// 3. Generate unique readable order ID (e.g. ORD-20260812-7X49)
		const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
		const orderId = `ORD-${Date.now().toString().slice(-6)}-${randomSuffix}`;
		const now = new Date().toISOString();

		const estimatedDeliveryDate = new Date();
		estimatedDeliveryDate.setDate(estimatedDeliveryDate.getDate() + 4);
		const estimatedDelivery = estimatedDeliveryDate.toLocaleDateString('en-US', {
			weekday: 'short',
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});

		// 4. Execute atomic transaction in SQLite
		const tx = await db.transaction('write');
		try {
			// Deduct inventory atomically
			for (const snapshot of calculation.snapshots) {
				const stockUpdate = await tx.execute({
					sql: 'UPDATE product_variants SET stock = stock - ? WHERE id = ? AND stock >= ?',
					args: [snapshot.quantity, snapshot.variantId, snapshot.quantity]
				});

				if (stockUpdate.rowsAffected === 0) {
					await tx.rollback();
					return {
						success: false,
						errors: [`Insufficient inventory for ${snapshot.productTitle} (${snapshot.size}). Please adjust your bag.`]
					};
				}
			}

			// Insert Order
			await tx.execute({
				sql: `
					INSERT INTO orders (
						id, created_at, status, customer_full_name, customer_email, customer_phone,
						customer_address, customer_city, customer_postal_code, customer_country,
						customer_notes, subtotal, shipping_fee, discount_amount, total_amount,
						payment_method, estimated_delivery
					) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
				`,
				args: [
					orderId,
					now,
					'PAID',
					customer.fullName,
					customer.email,
					customer.phone || null,
					customer.address,
					customer.city,
					customer.postalCode,
					customer.country,
					customer.notes || null,
					calculation.subtotal,
					calculation.shippingFee,
					0,
					calculation.totalAmount,
					paymentMethod,
					estimatedDelivery
				]
			});

			// Insert Order Items
			for (const item of calculation.snapshots) {
				const itemId = `item-${Math.random().toString(36).substring(2, 9)}`;
				await tx.execute({
					sql: `
						INSERT INTO order_items (
							id, order_id, product_id, variant_id, product_title, product_slug,
							image_url, size, color, unit_price, quantity, subtotal
						) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
					`,
					args: [
						itemId,
						orderId,
						item.productId,
						item.variantId,
						item.productTitle,
						item.productSlug,
						item.image,
						item.size,
						item.color,
						item.unitPrice,
						item.quantity,
						item.subtotal
					]
				});
			}

			await tx.commit();
		} catch (err) {
			await tx.rollback();
			console.error('Error creating order in SQLite:', err);
			return {
				success: false,
				errors: ['An unexpected error occurred while placing your order. Please try again.']
			};
		}

		const order: Order = {
			id: orderId,
			createdAt: now,
			status: 'PAID',
			customer,
			items: calculation.snapshots,
			subtotal: calculation.subtotal,
			shippingFee: calculation.shippingFee,
			discountAmount: 0,
			totalAmount: calculation.totalAmount,
			paymentMethod,
			estimatedDelivery
		};

		return { success: true, order };
	},

	/**
	 * Fetch order by ID from SQLite
	 */
	async getOrderById(orderId: string): Promise<Order | null> {
		await initDatabase();

		const orderResult = await db.execute({
			sql: 'SELECT * FROM orders WHERE id = ? LIMIT 1',
			args: [orderId]
		});

		if (orderResult.rows.length === 0) {
			return null;
		}

		const row = orderResult.rows[0] as unknown as OrderRow;

		const itemsResult = await db.execute({
			sql: 'SELECT * FROM order_items WHERE order_id = ?',
			args: [orderId]
		});
		const itemRows = itemsResult.rows as unknown as OrderItemRow[];

		const items: OrderItemSnapshot[] = itemRows.map((i) => ({
			productId: i.product_id,
			variantId: i.variant_id,
			productTitle: i.product_title,
			productSlug: i.product_slug,
			image: i.image_url,
			size: i.size as ClothingSize,
			color: i.color,
			unitPrice: i.unit_price,
			quantity: i.quantity,
			subtotal: i.subtotal
		}));

		const customer: CustomerInfo = {
			fullName: row.customer_full_name,
			email: row.customer_email,
			phone: row.customer_phone || '',
			address: row.customer_address,
			city: row.customer_city,
			postalCode: row.customer_postal_code,
			country: row.customer_country,
			notes: row.customer_notes || undefined
		};

		return {
			id: row.id,
			createdAt: row.created_at,
			status: row.status as OrderStatus,
			customer,
			items,
			subtotal: row.subtotal,
			shippingFee: row.shipping_fee,
			discountAmount: row.discount_amount,
			totalAmount: row.total_amount,
			paymentMethod: row.payment_method,
			estimatedDelivery: row.estimated_delivery
		};
	},

	/**
	 * Fetch all orders with optional status filter for Admin
	 */
	async getAllOrders(status?: string): Promise<Order[]> {
		await initDatabase();

		const conditions: string[] = ['1=1'];
		const args: string[] = [];

		if (status && status !== 'ALL') {
			conditions.push('status = ?');
			args.push(status);
		}

		const ordersResult = await db.execute({
			sql: `SELECT * FROM orders WHERE ${conditions.join(' AND ')} ORDER BY created_at DESC`,
			args
		});

		const orderRows = ordersResult.rows as unknown as OrderRow[];
		if (orderRows.length === 0) return [];

		const orderIds = orderRows.map((r) => r.id);
		const placeholders = orderIds.map(() => '?').join(',');
		const itemsResult = await db.execute({
			sql: `SELECT * FROM order_items WHERE order_id IN (${placeholders})`,
			args: orderIds
		});
		const itemRows = itemsResult.rows as unknown as OrderItemRow[];

		const itemsByOrderId = new Map<string, OrderItemSnapshot[]>();
		for (const i of itemRows) {
			if (!itemsByOrderId.has(i.order_id)) {
				itemsByOrderId.set(i.order_id, []);
			}
			itemsByOrderId.get(i.order_id)!.push({
				productId: i.product_id,
				variantId: i.variant_id,
				productTitle: i.product_title,
				productSlug: i.product_slug,
				image: i.image_url,
				size: i.size as ClothingSize,
				color: i.color,
				unitPrice: i.unit_price,
				quantity: i.quantity,
				subtotal: i.subtotal
			});
		}

		return orderRows.map((row) => ({
			id: row.id,
			createdAt: row.created_at,
			status: row.status as OrderStatus,
			customer: {
				fullName: row.customer_full_name,
				email: row.customer_email,
				phone: row.customer_phone || '',
				address: row.customer_address,
				city: row.customer_city,
				postalCode: row.customer_postal_code,
				country: row.customer_country,
				notes: row.customer_notes || undefined
			},
			items: itemsByOrderId.get(row.id) || [],
			subtotal: row.subtotal,
			shippingFee: row.shipping_fee,
			discountAmount: row.discount_amount,
			totalAmount: row.total_amount,
			paymentMethod: row.payment_method,
			estimatedDelivery: row.estimated_delivery
		}));
	},

	/**
	 * Update order lifecycle status in SQLite
	 */
	async updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
		await initDatabase();

		const result = await db.execute({
			sql: 'UPDATE orders SET status = ? WHERE id = ?',
			args: [status, orderId]
		});

		return result.rowsAffected > 0;
	},

	/**
	 * Get high-level KPI order metrics for the Admin Dashboard
	 */
	async getOrderStats(): Promise<{
		totalRevenue: number;
		totalOrders: number;
		paidOrders: number;
		processingOrders: number;
		shippedOrders: number;
		deliveredOrders: number;
	}> {
		await initDatabase();

		const result = await db.execute(`
			SELECT 
				COUNT(*) as total_orders,
				COALESCE(SUM(total_amount), 0) as total_revenue,
				COALESCE(SUM(CASE WHEN status = 'PAID' THEN 1 ELSE 0 END), 0) as paid_orders,
				COALESCE(SUM(CASE WHEN status = 'PROCESSING' THEN 1 ELSE 0 END), 0) as processing_orders,
				COALESCE(SUM(CASE WHEN status = 'SHIPPED' THEN 1 ELSE 0 END), 0) as shipped_orders,
				COALESCE(SUM(CASE WHEN status = 'DELIVERED' OR status = 'COMPLETED' THEN 1 ELSE 0 END), 0) as delivered_orders
			FROM orders
			WHERE status != 'CANCELLED'
		`);

		const row = result.rows[0];
		return {
			totalRevenue: Number(row?.total_revenue || 0),
			totalOrders: Number(row?.total_orders || 0),
			paidOrders: Number(row?.paid_orders || 0),
			processingOrders: Number(row?.processing_orders || 0),
			shippedOrders: Number(row?.shipped_orders || 0),
			deliveredOrders: Number(row?.delivered_orders || 0)
		};
	},

	/**
	 * Fetch order history for a specific customer email
	 */
	async getOrdersByCustomerEmail(email: string): Promise<Order[]> {
		if (!email || !email.trim()) return [];

		await initDatabase();

		const ordersResult = await db.execute({
			sql: `SELECT * FROM orders WHERE LOWER(customer_email) = LOWER(?) ORDER BY created_at DESC`,
			args: [email.trim()]
		});

		const orderRows = ordersResult.rows as unknown as OrderRow[];
		if (orderRows.length === 0) return [];

		const orderIds = orderRows.map((r) => r.id);
		const placeholders = orderIds.map(() => '?').join(',');
		const itemsResult = await db.execute({
			sql: `SELECT * FROM order_items WHERE order_id IN (${placeholders})`,
			args: orderIds
		});
		const itemRows = itemsResult.rows as unknown as OrderItemRow[];

		const itemsByOrderId = new Map<string, OrderItemSnapshot[]>();
		for (const i of itemRows) {
			if (!itemsByOrderId.has(i.order_id)) {
				itemsByOrderId.set(i.order_id, []);
			}
			itemsByOrderId.get(i.order_id)!.push({
				productId: i.product_id,
				variantId: i.variant_id,
				productTitle: i.product_title,
				productSlug: i.product_slug,
				image: i.image_url,
				size: i.size as ClothingSize,
				color: i.color,
				unitPrice: i.unit_price,
				quantity: i.quantity,
				subtotal: i.subtotal
			});
		}

		return orderRows.map((row) => ({
			id: row.id,
			createdAt: row.created_at,
			status: row.status as OrderStatus,
			customer: {
				fullName: row.customer_full_name,
				email: row.customer_email,
				phone: row.customer_phone || '',
				address: row.customer_address,
				city: row.customer_city,
				postalCode: row.customer_postal_code,
				country: row.customer_country,
				notes: row.customer_notes || undefined
			},
			items: itemsByOrderId.get(row.id) || [],
			subtotal: row.subtotal,
			shippingFee: row.shipping_fee,
			discountAmount: row.discount_amount,
			totalAmount: row.total_amount,
			paymentMethod: row.payment_method,
			estimatedDelivery: row.estimated_delivery
		}));
	}
};


