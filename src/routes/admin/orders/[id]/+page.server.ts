import { orderService } from '$lib/server/services/orderService';
import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { OrderStatus } from '$lib/types';

export const load: PageServerLoad = async ({ params }) => {
	const order = await orderService.getOrderById(params.id);

	if (!order) {
		throw error(404, {
			message: `Order #${params.id} was not found.`
		});
	}

	return {
		order
	};
};

export const actions: Actions = {
	updateStatus: async ({ request, params }) => {
		const formData = await request.formData();
		const status = formData.get('status')?.toString() as OrderStatus;

		if (!status) {
			return fail(400, { error: 'Status is required.' });
		}

		const success = await orderService.updateOrderStatus(params.id, status);
		if (!success) {
			return fail(500, { error: 'Failed to update order status.' });
		}

		return { success: true };
	}
};
