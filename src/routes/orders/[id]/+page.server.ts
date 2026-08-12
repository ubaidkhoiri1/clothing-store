import { orderService } from '$lib/server/services/orderService';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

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
