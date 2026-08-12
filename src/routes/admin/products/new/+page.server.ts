import { productService } from '$lib/server/services/productService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { ClothingSize, Product, ProductCategory, ProductVariant } from '$lib/types';

export const load: PageServerLoad = async () => {
	return {};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		const title = formData.get('title')?.toString().trim();
		const slugInput = formData.get('slug')?.toString().trim();
		const subtitle = formData.get('subtitle')?.toString().trim() || '';
		const description = formData.get('description')?.toString().trim() || '';
		const category = (formData.get('category')?.toString().trim() as ProductCategory) || 'men';
		const basePriceStr = formData.get('basePrice')?.toString().trim();
		const compareAtPriceStr = formData.get('compareAtPrice')?.toString().trim();
		const detailsText = formData.get('detailsText')?.toString().trim() || '';
		const careText = formData.get('careText')?.toString().trim() || '';
		const imagesText = formData.get('imagesText')?.toString().trim() || '';
		const tagsText = formData.get('tagsText')?.toString().trim() || '';
		const featured = formData.get('featured') === 'on' || formData.get('featured') === 'true';
		const isNewArrival = formData.get('isNewArrival') === 'on' || formData.get('isNewArrival') === 'true';
		const variantsJson = formData.get('variantsJson')?.toString();

		if (!title) {
			return fail(400, { error: 'Garment Title is required.' });
		}

		if (!basePriceStr || isNaN(parseFloat(basePriceStr)) || parseFloat(basePriceStr) <= 0) {
			return fail(400, { error: 'Valid Base Price is required.' });
		}

		const basePrice = parseFloat(basePriceStr);
		const compareAtPrice = compareAtPriceStr && !isNaN(parseFloat(compareAtPriceStr)) ? parseFloat(compareAtPriceStr) : undefined;

		// Generate clean slug
		const slug = slugInput
			? slugInput.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
			: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

		// Check if slug already exists
		const existingProduct = await productService.getProductBySlug(slug);
		if (existingProduct) {
			return fail(400, { error: `A product with slug "${slug}" already exists. Please choose a unique slug or title.` });
		}

		// Parse lines to array
		const details = detailsText
			.split('\n')
			.map((l) => l.trim())
			.filter((l) => l.length > 0);

		const careInstructions = careText
			.split('\n')
			.map((l) => l.trim())
			.filter((l) => l.length > 0);

		const images = imagesText
			.split('\n')
			.map((l) => l.trim())
			.filter((l) => l.startsWith('http') || l.startsWith('/'));

		if (images.length === 0) {
			// Fallback placeholder image if none provided
			images.push('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop');
		}

		const tags = tagsText
			.split(',')
			.map((t) => t.trim().toLowerCase())
			.filter((t) => t.length > 0);

		// Parse variants
		let parsedVariants: Array<{
			size: string;
			color: string;
			colorHex: string;
			stock: number;
			sku?: string;
			priceAdjustment?: number;
		}> = [];

		try {
			if (variantsJson) {
				parsedVariants = JSON.parse(variantsJson);
			}
		} catch {
			return fail(400, { error: 'Invalid variants data format.' });
		}

		if (!Array.isArray(parsedVariants) || parsedVariants.length === 0) {
			return fail(400, { error: 'Please specify at least one product size/color variant with inventory stock.' });
		}

		const productId = `prod-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;

		const variants: ProductVariant[] = parsedVariants.map((v, index) => {
			const sizeKey = v.size.toLowerCase();
			const colorCode = v.color.substring(0, 3).toUpperCase();
			const fallbackSku = `${slug.substring(0, 4).toUpperCase()}-${colorCode}-${v.size}`;

			return {
				id: `v-${productId}-${sizeKey}-${index}`,
				sku: v.sku && v.sku.trim() ? v.sku.trim() : fallbackSku,
				size: v.size as ClothingSize,
				color: v.color || 'Standard',
				colorHex: v.colorHex || '#18181b',
				stock: Number(v.stock) >= 0 ? Number(v.stock) : 0,
				priceAdjustment: v.priceAdjustment ? Number(v.priceAdjustment) : undefined
			};
		});

		const newProduct: Product = {
			id: productId,
			slug,
			title,
			subtitle,
			description,
			details,
			careInstructions,
			category,
			basePrice,
			compareAtPrice,
			images,
			variants,
			featured,
			isNewArrival,
			tags,
			rating: 5.0,
			reviewsCount: 0
		};

		const result = await productService.createProduct(newProduct);
		if (!result.success) {
			return fail(500, { error: result.error || 'Failed to save product in SQLite.' });
		}

		throw redirect(303, '/admin/products');
	}
};
