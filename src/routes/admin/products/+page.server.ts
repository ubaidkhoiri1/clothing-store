import { productService } from '$lib/server/services/productService';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const products = await productService.getProducts();

	return {
		products,
		totalCount: products.length
	};
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const formData = await request.formData();
		const id = formData.get('id')?.toString();

		if (!id) {
			return fail(400, { error: 'Product ID is required to delete.' });
		}

		const success = await productService.deleteProduct(id);
		if (!success) {
			return fail(500, { error: 'Failed to delete product from database.' });
		}

		return { success: true };
	}
};
