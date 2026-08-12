import type { Product, ProductVariant, CartItem } from '$lib/types';
import { toast } from './toast.svelte';

export interface CartItemDisplay extends CartItem {
	title: string;
	subtitle: string;
	slug: string;
	image: string;
	size: string;
	color: string;
	unitPrice: number;
	maxStock: number;
}

class CartState {
	items = $state<CartItemDisplay[]>([]);
	isDrawerOpen = $state<boolean>(false);
	private currentUserId: string | null = null;
	private isInitialized = false;

	constructor() {
		// Initialize empty state; user sync will trigger via +layout.svelte
	}

	/**
	 * Associate cart state with the logged-in user (or null if guest/logged out)
	 */
	setUser(userId: string | null | undefined) {
		const newUserId = userId || null;
		if (this.currentUserId === newUserId && this.isInitialized) {
			return;
		}

		this.currentUserId = newUserId;
		this.isInitialized = true;

		if (!this.currentUserId) {
			// Unauthenticated: Shopping bag is strictly empty
			this.items = [];
			return;
		}

		// Authenticated: Load this user's persistent cart from localStorage
		this.loadUserCart(this.currentUserId);
	}

	private getStorageKey(userId: string): string {
		return `clothing_store_cart_user_${userId}`;
	}

	private loadUserCart(userId: string) {
		if (typeof window === 'undefined') return;
		try {
			const saved = localStorage.getItem(this.getStorageKey(userId));
			if (saved) {
				this.items = JSON.parse(saved);
			} else {
				this.items = [];
			}
		} catch (e) {
			console.error('Failed to load user cart from localStorage', e);
			this.items = [];
		}
	}

	private saveToStorage() {
		if (typeof window === 'undefined') return;
		if (!this.currentUserId) {
			this.items = [];
			return;
		}
		try {
			localStorage.setItem(this.getStorageKey(this.currentUserId), JSON.stringify(this.items));
		} catch (e) {
			console.error('Failed to save user cart to localStorage', e);
		}
	}

	get isLoggedIn(): boolean {
		return !!this.currentUserId;
	}

	// Computed total item count (0 when not logged in)
	get totalItemsCount(): number {
		if (!this.currentUserId) return 0;
		return this.items.reduce((total, item) => total + item.quantity, 0);
	}

	// Computed subtotal (0 when not logged in)
	get subtotal(): number {
		if (!this.currentUserId) return 0;
		return this.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
	}

	// Computed shipping cost (free over $100)
	get shippingFee(): number {
		if (!this.currentUserId || this.items.length === 0) return 0;
		return this.subtotal >= 100 ? 0 : 12;
	}

	// Computed grand total
	get grandTotal(): number {
		if (!this.currentUserId) return 0;
		return this.subtotal + this.shippingFee;
	}

	/**
	 * Add item to cart - requires user authentication
	 */
	addItem(product: Product, variant: ProductVariant, quantity = 1): boolean {
		if (!this.currentUserId) {
			toast.info('Please sign in to add items to your shopping bag.');
			return false;
		}

		if (variant.stock <= 0) {
			toast.error(`${product.title} (${variant.size}) is currently out of stock.`);
			return false;
		}

		const existingIndex = this.items.findIndex(
			(i) => i.productId === product.id && i.variantId === variant.id
		);

		const unitPrice = product.basePrice + (variant.priceAdjustment ?? 0);

		if (existingIndex > -1) {
			const currentQty = this.items[existingIndex].quantity;
			const newQty = currentQty + quantity;

			if (newQty > variant.stock) {
				toast.error(`Cannot add more. Only ${variant.stock} available in stock.`);
				return false;
			}

			this.items[existingIndex].quantity = newQty;
		} else {
			if (quantity > variant.stock) {
				toast.error(`Only ${variant.stock} available in stock.`);
				return false;
			}

			this.items.push({
				productId: product.id,
				variantId: variant.id,
				quantity,
				title: product.title,
				subtitle: product.subtitle,
				slug: product.slug,
				image: product.images[0] || '',
				size: variant.size,
				color: variant.color,
				unitPrice,
				maxStock: variant.stock
			});
		}

		this.saveToStorage();
		toast.success(`Added ${product.title} (${variant.size}) to your bag.`);
		this.isDrawerOpen = true;
		return true;
	}

	/**
	 * Update quantity of a cart item
	 */
	updateQuantity(productId: string, variantId: string, delta: number) {
		if (!this.currentUserId) return;

		const index = this.items.findIndex(
			(i) => i.productId === productId && i.variantId === variantId
		);

		if (index === -1) return;

		const item = this.items[index];
		const newQty = item.quantity + delta;

		if (newQty <= 0) {
			this.removeItem(productId, variantId);
			return;
		}

		if (newQty > item.maxStock) {
			toast.error(`Stock limit reached (${item.maxStock} max).`);
			return;
		}

		item.quantity = newQty;
		this.saveToStorage();
	}

	/**
	 * Remove item completely from cart
	 */
	removeItem(productId: string, variantId: string) {
		if (!this.currentUserId) return;

		const item = this.items.find((i) => i.productId === productId && i.variantId === variantId);
		this.items = this.items.filter(
			(i) => !(i.productId === productId && i.variantId === variantId)
		);
		this.saveToStorage();
		if (item) {
			toast.info(`Removed ${item.title} (${item.size}) from bag.`);
		}
	}

	/**
	 * Clear entire cart
	 */
	clearCart() {
		if (!this.currentUserId) return;
		this.items = [];
		this.saveToStorage();
	}

	/**
	 * Drawer state toggles
	 */
	openDrawer() {
		this.isDrawerOpen = true;
	}

	closeDrawer() {
		this.isDrawerOpen = false;
	}

	toggleDrawer() {
		this.isDrawerOpen = !this.isDrawerOpen;
	}
}

export const cart = new CartState();
