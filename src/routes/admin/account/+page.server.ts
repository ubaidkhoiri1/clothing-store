import { authService } from '$lib/server/services/authService';
import { orderService } from '$lib/server/services/orderService';
import { productService } from '$lib/server/services/productService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		throw redirect(303, '/login?redirectTo=/admin/account');
	}

	if (locals.user.role !== 'admin') {
		throw redirect(303, '/account');
	}

	const [orderStats, inventoryStats, products, customers] = await Promise.all([
		orderService.getOrderStats(),
		productService.getInventoryStats(),
		productService.getProducts(),
		authService.getAllCustomers()
	]);

	return {
		user: locals.user,
		stats: {
			totalOrders: orderStats.totalOrders,
			totalRevenue: orderStats.totalRevenue,
			totalProducts: products.length,
			totalVariants: inventoryStats.totalVariants,
			totalCustomers: customers.length
		}
	};
};

export const actions: Actions = {
	changePassword: async ({ request, locals }) => {
		if (!locals.user || locals.user.role !== 'admin') {
			throw redirect(303, '/login?redirectTo=/admin/account');
		}

		const data = await request.formData();
		const currentPassword = data.get('currentPassword')?.toString();
		const newPassword = data.get('newPassword')?.toString();
		const confirmPassword = data.get('confirmPassword')?.toString();

		if (!currentPassword || !newPassword || !confirmPassword) {
			return fail(400, {
				error: 'Please fill in all password fields.'
			});
		}

		if (newPassword !== confirmPassword) {
			return fail(400, {
				error: 'New password and confirmation do not match.'
			});
		}

		if (newPassword.length < 6) {
			return fail(400, {
				error: 'New password must be at least 6 characters long.'
			});
		}

		const result = await authService.changePassword(locals.user.id, currentPassword, newPassword);

		if (!result.success) {
			return fail(400, {
				error: result.error || 'Failed to update password.'
			});
		}

		return {
			passwordUpdated: true
		};
	}
};
