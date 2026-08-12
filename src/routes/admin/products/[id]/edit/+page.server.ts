import { productService } from '$lib/server/services/productService';
import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { ProductCategory, Product, ProductVariant } from '$lib/types';

export const load: PageServerLoad = async ({ params }) => {
	const product = await productService.getProductById(params.id);

	if (!product) {
		throw error(404, {
			message: `Garment with ID "${params.id}" was not found.`
		});
	}

	return {
		product
	};
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const formData = await request.formData();

		const title = formData.get('title')?.toString().trim();
		const slug = formData.get('slug')?.toString().trim();
		const subtitle = formData.get('subtitle')?.toString().trim() || '';
		const description = formData.get('description')?.toString().trim();
		const category = formData.get('category')?.toString() as ProductCategory;
		const basePriceStr = formData.get('basePrice')?.toString();
		const compareAtPriceStr = formData.get('compareAtPrice')?.toString();
		const detailsRaw = formData.get('details')?.toString();
		const careRaw = formData.get('careInstructions')?.toString();
		const imagesRaw = formData.get('images')?.toString();
		const tagsRaw = formData.get('tags')?.toString();
		const featured = formData.get('featured') === 'on';
		const isNewArrival = formData.get('isNewArrival') === 'on';
		const variantsJson = formData.get('variantsJson')?.toString();

		if (!title || !slug || !description || !category || !basePriceStr) {
			return fail(400, {
				error: 'Please complete all required fields (Title, Slug, Category, Description, Base Price).'
			});
		}

		const basePrice = parseFloat(basePriceStr);
		const compareAtPrice = compareAtPriceStr ? parseFloat(compareAtPriceStr) : undefined;

		let details: string[] = [];
		if (detailsRaw) {
			details = detailsRaw.split('\n').map((s) => s.trim()).filter(Boolean);
		}

		let careInstructions: string[] = [];
		if (careRaw) {
			careInstructions = careRaw.split('\n').map((s) => s.trim()).filter(Boolean);
		}

		let images: string[] = [];
		if (imagesRaw) {
			images = imagesRaw.split('\n').map((s) => s.trim()).filter(Boolean);
		}

		let tags: string[] = [];
		if (tagsRaw) {
			tags = tagsRaw.split(',').map((s) => s.trim()).filter(Boolean);
		}

		let variants: ProductVariant[] = [];
		if (variantsJson) {
			try {
				variants = JSON.parse(variantsJson);
			} catch {
				return fail(400, { error: 'Invalid variant format.' });
			}
		}

		if (variants.length === 0) {
			return fail(400, {
				error: 'At least one variant (Size, Color, Stock) must be specified.'
			});
		}

		const existing = await productService.getProductById(params.id);

		const updatedProduct: Product = {
			id: params.id,
			title,
			slug,
			subtitle,
			description,
			category,
			basePrice,
			compareAtPrice,
			details,
			careInstructions,
			images,
			tags,
			featured,
			isNewArrival,
			variants,
			rating: existing?.rating || 4.9,
			reviewsCount: existing?.reviewsCount || 12
		};

		const result = await productService.updateProduct(params.id, updatedProduct);

		if (!result.success) {
			return fail(400, {
				error: result.error || 'Failed to update product in database.'
			});
		}

		throw redirect(303, '/admin/products');
	}
};
