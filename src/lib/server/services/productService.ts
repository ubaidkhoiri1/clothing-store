import { db, initDatabase } from '$lib/server/db';
import type { ClothingSize, Product, ProductCategory, ProductFilterParams, ProductVariant } from '$lib/types';

interface ProductRow {
	id: string;
	slug: string;
	title: string;
	subtitle: string | null;
	description: string;
	details: string;
	care_instructions: string;
	category: string;
	base_price: number;
	compare_at_price: number | null;
	images: string;
	featured: number;
	is_new_arrival: number;
	tags: string;
	rating: number;
	reviews_count: number;
	created_at: string;
	updated_at: string;
}

interface VariantRow {
	id: string;
	product_id: string;
	sku: string;
	size: string;
	color: string;
	color_hex: string;
	stock: number;
	price_adjustment: number;
	created_at: string;
}

function mapProduct(row: ProductRow, variants: VariantRow[]): Product {
	let details: string[] = [];
	let careInstructions: string[] = [];
	let images: string[] = [];
	let tags: string[] = [];

	try {
		details = JSON.parse(row.details || '[]');
	} catch {
		details = [];
	}

	try {
		careInstructions = JSON.parse(row.care_instructions || '[]');
	} catch {
		careInstructions = [];
	}

	try {
		images = JSON.parse(row.images || '[]');
	} catch {
		images = [];
	}

	try {
		tags = JSON.parse(row.tags || '[]');
	} catch {
		tags = [];
	}

	return {
		id: row.id,
		slug: row.slug,
		title: row.title,
		subtitle: row.subtitle || '',
		description: row.description,
		details,
		careInstructions,
		category: row.category as ProductCategory,
		basePrice: row.base_price,
		compareAtPrice: row.compare_at_price !== null ? row.compare_at_price : undefined,
		images,
		featured: Boolean(row.featured),
		isNewArrival: Boolean(row.is_new_arrival),
		tags,
		rating: row.rating,
		reviewsCount: row.reviews_count,
		variants: variants.map((v) => ({
			id: v.id,
			sku: v.sku,
			size: v.size as ClothingSize,
			color: v.color,
			colorHex: v.color_hex,
			stock: v.stock,
			priceAdjustment: v.price_adjustment !== 0 ? v.price_adjustment : undefined
		}))
	};
}

export const productService = {
	/**
	 * Get all products with server-side SQL filtering and sorting
	 */
	async getProducts(params: ProductFilterParams = {}): Promise<Product[]> {
		await initDatabase();

		const conditions: string[] = ['1=1'];
		const args: (string | number)[] = [];

		// Category filter
		if (params.category && params.category !== 'all') {
			conditions.push('(p.category = ? OR (p.category = \'unisex\' AND (? = \'men\' OR ? = \'women\')))');
			args.push(params.category, params.category, params.category);
		}

		// Search query filter (matches title, subtitle, description, tags)
		if (params.search && params.search.trim()) {
			const query = `%${params.search.toLowerCase().trim()}%`;
			conditions.push('(LOWER(p.title) LIKE ? OR LOWER(p.subtitle) LIKE ? OR LOWER(p.description) LIKE ? OR LOWER(p.tags) LIKE ?)');
			args.push(query, query, query, query);
		}

		// Price range
		if (typeof params.minPrice === 'number') {
			conditions.push('p.base_price >= ?');
			args.push(params.minPrice);
		}
		if (typeof params.maxPrice === 'number' && params.maxPrice > 0) {
			conditions.push('p.base_price <= ?');
			args.push(params.maxPrice);
		}

		// Size filter (checks if product has at least one variant matching size with stock > 0)
		if (params.size) {
			conditions.push('EXISTS (SELECT 1 FROM product_variants pv WHERE pv.product_id = p.id AND pv.size = ? AND pv.stock > 0)');
			args.push(params.size);
		}

		// Color filter
		if (params.color) {
			conditions.push('EXISTS (SELECT 1 FROM product_variants pv WHERE pv.product_id = p.id AND LOWER(pv.color) = LOWER(?) AND pv.stock > 0)');
			args.push(params.color);
		}

		// Sorting
		let orderBy = 'p.featured DESC, p.created_at DESC';
		if (params.sort) {
			switch (params.sort) {
				case 'newest':
					orderBy = 'p.is_new_arrival DESC, p.created_at DESC';
					break;
				case 'price-asc':
					orderBy = 'p.base_price ASC';
					break;
				case 'price-desc':
					orderBy = 'p.base_price DESC';
					break;
				case 'rating':
					orderBy = 'p.rating DESC, p.reviews_count DESC';
					break;
				case 'featured':
				default:
					orderBy = 'p.featured DESC, p.created_at DESC';
					break;
			}
		}

		const sql = `
			SELECT p.* FROM products p
			WHERE ${conditions.join(' AND ')}
			ORDER BY ${orderBy}
		`;

		const productsResult = await db.execute({ sql, args });
		const productRows = productsResult.rows as unknown as ProductRow[];

		if (productRows.length === 0) {
			return [];
		}

		const productIds = productRows.map((r) => r.id);
		const placeholders = productIds.map(() => '?').join(',');
		const variantsResult = await db.execute({
			sql: `SELECT * FROM product_variants WHERE product_id IN (${placeholders}) ORDER BY sku ASC`,
			args: productIds
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		const variantsByProductId = new Map<string, VariantRow[]>();
		for (const v of variantRows) {
			if (!variantsByProductId.has(v.product_id)) {
				variantsByProductId.set(v.product_id, []);
			}
			variantsByProductId.get(v.product_id)!.push(v);
		}

		return productRows.map((row) => mapProduct(row, variantsByProductId.get(row.id) || []));
	},

	/**
	 * Retrieve a single product by slug
	 */
	async getProductBySlug(slug: string): Promise<Product | null> {
		await initDatabase();

		const productResult = await db.execute({
			sql: 'SELECT * FROM products WHERE slug = ? LIMIT 1',
			args: [slug]
		});

		if (productResult.rows.length === 0) {
			return null;
		}

		const productRow = productResult.rows[0] as unknown as ProductRow;
		const variantsResult = await db.execute({
			sql: 'SELECT * FROM product_variants WHERE product_id = ? ORDER BY sku ASC',
			args: [productRow.id]
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		return mapProduct(productRow, variantRows);
	},

	/**
	 * Retrieve a single product by ID
	 */
	async getProductById(id: string): Promise<Product | null> {
		await initDatabase();

		const productResult = await db.execute({
			sql: 'SELECT * FROM products WHERE id = ? LIMIT 1',
			args: [id]
		});

		if (productResult.rows.length === 0) {
			return null;
		}

		const productRow = productResult.rows[0] as unknown as ProductRow;
		const variantsResult = await db.execute({
			sql: 'SELECT * FROM product_variants WHERE product_id = ? ORDER BY sku ASC',
			args: [productRow.id]
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		return mapProduct(productRow, variantRows);
	},

	/**
	 * Get featured products for homepage showcase
	 */
	async getFeaturedProducts(limit = 4): Promise<Product[]> {
		await initDatabase();

		const productsResult = await db.execute({
			sql: 'SELECT * FROM products WHERE featured = 1 ORDER BY created_at DESC LIMIT ?',
			args: [limit]
		});
		const productRows = productsResult.rows as unknown as ProductRow[];

		if (productRows.length === 0) return [];

		const productIds = productRows.map((r) => r.id);
		const placeholders = productIds.map(() => '?').join(',');
		const variantsResult = await db.execute({
			sql: `SELECT * FROM product_variants WHERE product_id IN (${placeholders}) ORDER BY sku ASC`,
			args: productIds
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		const variantsByProductId = new Map<string, VariantRow[]>();
		for (const v of variantRows) {
			if (!variantsByProductId.has(v.product_id)) {
				variantsByProductId.set(v.product_id, []);
			}
			variantsByProductId.get(v.product_id)!.push(v);
		}

		return productRows.map((row) => mapProduct(row, variantsByProductId.get(row.id) || []));
	},

	/**
	 * Get new arrival products
	 */
	async getNewArrivals(limit = 4): Promise<Product[]> {
		await initDatabase();

		const productsResult = await db.execute({
			sql: 'SELECT * FROM products WHERE is_new_arrival = 1 ORDER BY created_at DESC LIMIT ?',
			args: [limit]
		});
		const productRows = productsResult.rows as unknown as ProductRow[];

		if (productRows.length === 0) return [];

		const productIds = productRows.map((r) => r.id);
		const placeholders = productIds.map(() => '?').join(',');
		const variantsResult = await db.execute({
			sql: `SELECT * FROM product_variants WHERE product_id IN (${placeholders}) ORDER BY sku ASC`,
			args: productIds
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		const variantsByProductId = new Map<string, VariantRow[]>();
		for (const v of variantRows) {
			if (!variantsByProductId.has(v.product_id)) {
				variantsByProductId.set(v.product_id, []);
			}
			variantsByProductId.get(v.product_id)!.push(v);
		}

		return productRows.map((row) => mapProduct(row, variantsByProductId.get(row.id) || []));
	},

	/**
	 * Get related products within the same category
	 */
	async getRelatedProducts(currentProductId: string, category: ProductCategory, limit = 4): Promise<Product[]> {
		await initDatabase();

		const productsResult = await db.execute({
			sql: "SELECT * FROM products WHERE id != ? AND (category = ? OR category = 'unisex') LIMIT ?",
			args: [currentProductId, category, limit]
		});
		const productRows = productsResult.rows as unknown as ProductRow[];

		if (productRows.length === 0) return [];

		const productIds = productRows.map((r) => r.id);
		const placeholders = productIds.map(() => '?').join(',');
		const variantsResult = await db.execute({
			sql: `SELECT * FROM product_variants WHERE product_id IN (${placeholders}) ORDER BY sku ASC`,
			args: productIds
		});
		const variantRows = variantsResult.rows as unknown as VariantRow[];

		const variantsByProductId = new Map<string, VariantRow[]>();
		for (const v of variantRows) {
			if (!variantsByProductId.has(v.product_id)) {
				variantsByProductId.set(v.product_id, []);
			}
			variantsByProductId.get(v.product_id)!.push(v);
		}

		return productRows.map((row) => mapProduct(row, variantsByProductId.get(row.id) || []));
	},

	/**
	 * Validate stock availability for a specific variant
	 */
	async checkAvailability(
		productId: string,
		variantId: string,
		requestedQty: number
	): Promise<{
		valid: boolean;
		product: Product | null;
		variant: ProductVariant | null;
		message?: string;
	}> {
		const product = await this.getProductById(productId);
		if (!product) {
			return { valid: false, product: null, variant: null, message: 'Product not found.' };
		}

		const variant = product.variants.find((v) => v.id === variantId);
		if (!variant) {
			return { valid: false, product, variant: null, message: 'Selected variant is not available.' };
		}

		if (variant.stock <= 0) {
			return { valid: false, product, variant, message: `The ${variant.color} / ${variant.size} is out of stock.` };
		}

		if (requestedQty > variant.stock) {
			return {
				valid: false,
				product,
				variant,
				message: `Only ${variant.stock} units available for ${variant.color} / ${variant.size}.`
			};
		}

		return { valid: true, product, variant };
	},

	/**
	 * Deduct stock upon verified order placement
	 */
	async decrementStock(productId: string, variantId: string, quantity: number): Promise<boolean> {
		await initDatabase();

		const result = await db.execute({
			sql: 'UPDATE product_variants SET stock = stock - ? WHERE id = ? AND product_id = ? AND stock >= ?',
			args: [quantity, variantId, productId, quantity]
		});

		return result.rowsAffected > 0;
	},

	/**
	 * Insert a new product and its variants into SQLite
	 */
	async createProduct(product: Product): Promise<{ success: boolean; product?: Product; error?: string }> {
		await initDatabase();

		const now = new Date().toISOString();
		const tx = await db.transaction('write');

		try {
			await tx.execute({
				sql: `
					INSERT INTO products (
						id, slug, title, subtitle, description, details, care_instructions,
						category, base_price, compare_at_price, images, featured, is_new_arrival,
						tags, rating, reviews_count, created_at, updated_at
					) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
				`,
				args: [
					product.id,
					product.slug,
					product.title,
					product.subtitle || null,
					product.description,
					JSON.stringify(product.details || []),
					JSON.stringify(product.careInstructions || []),
					product.category,
					product.basePrice,
					product.compareAtPrice ?? null,
					JSON.stringify(product.images || []),
					product.featured ? 1 : 0,
					product.isNewArrival ? 1 : 0,
					JSON.stringify(product.tags || []),
					product.rating || 0,
					product.reviewsCount || 0,
					now,
					now
				]
			});

			for (const v of product.variants) {
				await tx.execute({
					sql: `
						INSERT INTO product_variants (
							id, product_id, sku, size, color, color_hex, stock, price_adjustment, created_at
						) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
					`,
					args: [
						v.id,
						product.id,
						v.sku,
						v.size,
						v.color,
						v.colorHex,
						v.stock,
						v.priceAdjustment || 0,
						now
					]
				});
			}

			await tx.commit();
			return { success: true, product };
		} catch (err: unknown) {
			await tx.rollback();
			const message = err instanceof Error ? err.message : 'Failed to insert product';
			return { success: false, error: message };
		}
	},

	/**
	 * Delete a product and its variants by ID
	 */
	async deleteProduct(id: string): Promise<boolean> {
		await initDatabase();

		const tx = await db.transaction('write');
		try {
			await tx.execute({
				sql: 'DELETE FROM product_variants WHERE product_id = ?',
				args: [id]
			});
			const res = await tx.execute({
				sql: 'DELETE FROM products WHERE id = ?',
				args: [id]
			});
			await tx.commit();
			return res.rowsAffected > 0;
		} catch (err) {
			await tx.rollback();
			console.error('Failed to delete product:', err);
			return false;
		}
	},

	/**
	 * Update an existing product and synchronize its variants
	 */
	async updateProduct(id: string, product: Product): Promise<{ success: boolean; error?: string }> {
		await initDatabase();

		const now = new Date().toISOString();
		const tx = await db.transaction('write');

		try {
			// Update product record
			const updateRes = await tx.execute({
				sql: `
					UPDATE products SET
						slug = ?, title = ?, subtitle = ?, description = ?, details = ?, care_instructions = ?,
						category = ?, base_price = ?, compare_at_price = ?, images = ?, featured = ?, is_new_arrival = ?,
						tags = ?, updated_at = ?
					WHERE id = ?
				`,
				args: [
					product.slug,
					product.title,
					product.subtitle || null,
					product.description,
					JSON.stringify(product.details || []),
					JSON.stringify(product.careInstructions || []),
					product.category,
					product.basePrice,
					product.compareAtPrice ?? null,
					JSON.stringify(product.images || []),
					product.featured ? 1 : 0,
					product.isNewArrival ? 1 : 0,
					JSON.stringify(product.tags || []),
					now,
					id
				]
			});

			if (updateRes.rowsAffected === 0) {
				await tx.rollback();
				return { success: false, error: 'Product not found.' };
			}

			// Synchronize variants: delete old variants, insert updated set
			await tx.execute({
				sql: 'DELETE FROM product_variants WHERE product_id = ?',
				args: [id]
			});

			for (const v of product.variants) {
				await tx.execute({
					sql: `
						INSERT INTO product_variants (
							id, product_id, sku, size, color, color_hex, stock, price_adjustment, created_at
						) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
					`,
					args: [
						v.id,
						id,
						v.sku,
						v.size,
						v.color,
						v.colorHex,
						v.stock,
						v.priceAdjustment || 0,
						now
					]
				});
			}

			await tx.commit();
			return { success: true };
		} catch (err: unknown) {
			await tx.rollback();
			const message = err instanceof Error ? err.message : 'Failed to update product';
			return { success: false, error: message };
		}
	},

	/**
	 * Get flattened list of all variants across all products for inventory control
	 */
	async getAllVariants(): Promise<
		Array<{
			id: string;
			productId: string;
			productTitle: string;
			productSlug: string;
			image: string;
			sku: string;
			size: string;
			color: string;
			colorHex: string;
			stock: number;
			priceAdjustment?: number;
			basePrice: number;
		}>
	> {
		await initDatabase();

		const result = await db.execute(`
			SELECT 
				pv.id,
				pv.product_id,
				p.title as product_title,
				p.slug as product_slug,
				p.images as product_images,
				p.base_price,
				pv.sku,
				pv.size,
				pv.color,
				pv.color_hex,
				pv.stock,
				pv.price_adjustment
			FROM product_variants pv
			JOIN products p ON pv.product_id = p.id
			ORDER BY p.title ASC, pv.size ASC
		`);

		interface VariantJoinRow {
			id: string;
			product_id: string;
			product_title: string;
			product_slug: string;
			product_images: string;
			base_price: number;
			sku: string;
			size: string;
			color: string;
			color_hex: string;
			stock: number;
			price_adjustment: number;
		}

		const rows = result.rows as unknown as VariantJoinRow[];
		return rows.map((r) => {
			let image = '';
			try {
				const imgs = JSON.parse(r.product_images || '[]');
				image = imgs[0] || '';
			} catch {
				image = '';
			}

			return {
				id: r.id,
				productId: r.product_id,
				productTitle: r.product_title,
				productSlug: r.product_slug,
				image,
				sku: r.sku,
				size: r.size,
				color: r.color,
				colorHex: r.color_hex,
				stock: r.stock,
				priceAdjustment: r.price_adjustment || 0,
				basePrice: r.base_price
			};
		});
	},

	/**
	 * Instant update of stock quantity for a single SKU
	 */
	async updateVariantStock(variantId: string, newStock: number): Promise<boolean> {
		await initDatabase();

		const result = await db.execute({
			sql: 'UPDATE product_variants SET stock = ? WHERE id = ?',
			args: [Math.max(0, newStock), variantId]
		});

		return result.rowsAffected > 0;
	},

	/**
	 * Get inventory statistics for dashboard
	 */
	async getInventoryStats(): Promise<{
		totalProducts: number;
		totalVariants: number;
		totalStockUnits: number;
		lowStockVariants: number;
		outOfStockVariants: number;
		lowStockItems: Array<{ id: string; productTitle: string; size: string; color: string; stock: number; sku: string }>;
	}> {
		await initDatabase();

		const statsResult = await db.execute(`
			SELECT
				(SELECT COUNT(*) FROM products) as total_products,
				COUNT(*) as total_variants,
				COALESCE(SUM(pv.stock), 0) as total_stock_units,
				COALESCE(SUM(CASE WHEN pv.stock > 0 AND pv.stock <= 5 THEN 1 ELSE 0 END), 0) as low_stock_count,
				COALESCE(SUM(CASE WHEN pv.stock = 0 THEN 1 ELSE 0 END), 0) as out_of_stock_count
			FROM product_variants pv
		`);

		const lowStockItemsResult = await db.execute(`
			SELECT pv.id, p.title as product_title, pv.size, pv.color, pv.stock, pv.sku
			FROM product_variants pv
			JOIN products p ON pv.product_id = p.id
			WHERE pv.stock <= 5
			ORDER BY pv.stock ASC
			LIMIT 8
		`);

		const row = statsResult.rows[0];
		interface LowStockRow {
			id: string;
			product_title: string;
			size: string;
			color: string;
			stock: number;
			sku: string;
		}
		const lowStockRows = lowStockItemsResult.rows as unknown as LowStockRow[];

		return {
			totalProducts: Number(row?.total_products || 0),
			totalVariants: Number(row?.total_variants || 0),
			totalStockUnits: Number(row?.total_stock_units || 0),
			lowStockVariants: Number(row?.low_stock_count || 0),
			outOfStockVariants: Number(row?.out_of_stock_count || 0),
			lowStockItems: lowStockRows.map((r) => ({
				id: r.id,
				productTitle: r.product_title,
				size: r.size,
				color: r.color,
				stock: r.stock,
				sku: r.sku
			}))
		};
	}
};


