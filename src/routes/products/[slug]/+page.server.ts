import { productService } from '$lib/server/services/productService';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const product = await productService.getProductBySlug(params.slug);

	if (!product) {
		throw error(404, {
			message: 'The requested garment was not found in our catalog.'
		});
	}

	const relatedProducts = await productService.getRelatedProducts(product.id, product.category, 4);

	return {
		product,
		relatedProducts
	};
};
