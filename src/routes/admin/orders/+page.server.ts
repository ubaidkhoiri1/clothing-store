import { orderService } from '$lib/server/services/orderService';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { OrderStatus } from '$lib/types';

export const load: PageServerLoad = async ({ url }) => {
	const status = url.searchParams.get('status') || 'ALL';
	const orders = await orderService.getAllOrders(status);

	return {
		orders,
		currentStatus: status
	};
};

export const actions: Actions = {
	updateStatus: async ({ request }) => {
		const formData = await request.formData();
		const orderId = formData.get('orderId')?.toString();
		const status = formData.get('status')?.toString() as OrderStatus;

		if (!orderId || !status) {
			return fail(400, { error: 'Order ID and status are required.' });
		}

		const success = await orderService.updateOrderStatus(orderId, status);
		if (!success) {
			return fail(500, { error: 'Failed to update order status.' });
		}

		return { success: true };
	}
};
