import { productService } from '$lib/server/services/productService';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const variants = await productService.getAllVariants();
	const stats = await productService.getInventoryStats();

	return {
		variants,
		stats
	};
};

export const actions: Actions = {
	updateStock: async ({ request }) => {
		const formData = await request.formData();
		const variantId = formData.get('variantId')?.toString();
		const stockStr = formData.get('stock')?.toString();

		if (!variantId || stockStr === undefined) {
			return fail(400, { error: 'Variant ID and stock value are required.' });
		}

		const newStock = parseInt(stockStr, 10);
		if (isNaN(newStock) || newStock < 0) {
			return fail(400, { error: 'Please provide a non-negative integer for stock.' });
		}

		const success = await productService.updateVariantStock(variantId, newStock);
		if (!success) {
			return fail(500, { error: 'Failed to update variant stock in SQLite.' });
		}

		return { success: true };
	}
};
