import { productService } from '$lib/server/services/productService';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const featured = await productService.getFeaturedProducts(4);
	const newArrivals = await productService.getNewArrivals(4);

	return {
		featured,
		newArrivals
	};
};
