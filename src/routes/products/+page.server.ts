import { productService } from '$lib/server/services/productService';
import type { ClothingSize, ProductCategory, ProductFilterParams } from '$lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const category = (url.searchParams.get('category') as ProductCategory) || undefined;
	const size = (url.searchParams.get('size') as ClothingSize) || undefined;
	const color = url.searchParams.get('color') || undefined;
	const search = url.searchParams.get('search') || undefined;
	const sort = (url.searchParams.get('sort') as ProductFilterParams['sort']) || 'featured';
	
	const minPriceStr = url.searchParams.get('minPrice');
	const maxPriceStr = url.searchParams.get('maxPrice');
	const minPrice = minPriceStr ? parseFloat(minPriceStr) : undefined;
	const maxPrice = maxPriceStr ? parseFloat(maxPriceStr) : undefined;

	const filterParams: ProductFilterParams = {
		category,
		size,
		color,
		search,
		sort,
		minPrice,
		maxPrice
	};

	const products = await productService.getProducts(filterParams);

	return {
		products,
		totalCount: products.length,
		filters: filterParams
	};
};
