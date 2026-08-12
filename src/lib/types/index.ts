export type ProductCategory = 'all' | 'men' | 'women' | 'unisex' | 'outerwear' | 'accessories';

export type ClothingSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'ONE_SIZE';

export interface ProductVariant {
	id: string;
	sku: string;
	size: ClothingSize;
	color: string;
	colorHex: string;
	stock: number;
	priceAdjustment?: number; // optional delta from base price
}

export interface Product {
	id: string;
	slug: string;
	title: string;
	subtitle: string;
	description: string;
	details: string[];
	careInstructions: string[];
	category: ProductCategory;
	basePrice: number;
	compareAtPrice?: number; // original price for discount display
	images: string[];
	variants: ProductVariant[];
	featured?: boolean;
	isNewArrival?: boolean;
	tags: string[];
	rating: number;
	reviewsCount: number;
}

export interface CartItem {
	productId: string;
	variantId: string;
	quantity: number;
}

export interface CartItemHydrated {
	product: Product;
	variant: ProductVariant;
	quantity: number;
	unitPrice: number;
	subtotal: number;
}

export interface CustomerInfo {
	fullName: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	postalCode: string;
	country: string;
	notes?: string;
}

export type OrderStatus = 'PENDING' | 'PAID' | 'PROCESSING' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED';

export interface OrderItemSnapshot {
	productId: string;
	variantId: string;
	productTitle: string;
	productSlug: string;
	image: string;
	size: ClothingSize;
	color: string;
	unitPrice: number;
	quantity: number;
	subtotal: number;
}

export interface Order {
	id: string;
	createdAt: string;
	status: OrderStatus;
	customer: CustomerInfo;
	items: OrderItemSnapshot[];
	subtotal: number;
	shippingFee: number;
	discountAmount: number;
	totalAmount: number;
	paymentMethod: string;
	estimatedDelivery: string;
}

export interface ProductFilterParams {
	category?: ProductCategory;
	size?: ClothingSize;
	color?: string;
	minPrice?: number;
	maxPrice?: number;
	search?: string;
	sort?: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
}

export type UserRole = 'admin' | 'customer';

export interface User {
	id: string;
	email: string;
	fullName: string;
	role: UserRole;
	createdAt: string;
}

