import { orderService } from '$lib/server/services/orderService';
import { productService } from '$lib/server/services/productService';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [orderStats, inventoryStats, recentOrders, products] = await Promise.all([
		orderService.getOrderStats(),
		productService.getInventoryStats(),
		orderService.getAllOrders(),
		productService.getProducts()
	]);

	return {
		orderStats,
		inventoryStats,
		recentOrders: recentOrders.slice(0, 5),
		totalProducts: products.length
	};
};
