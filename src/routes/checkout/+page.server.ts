import { orderService } from '$lib/server/services/orderService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import type { CartItem, CustomerInfo } from '$lib/types';

export const load: PageServerLoad = async ({ locals }) => {
	// Require authentication to access checkout
	if (!locals.user) {
		throw redirect(303, '/login?redirectTo=/checkout');
	}

	return {
		user: locals.user
	};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		// Require authentication before processing order
		if (!locals.user) {
			throw redirect(303, '/login?redirectTo=/checkout');
		}

		const data = await request.formData();

		const fullName = data.get('fullName')?.toString().trim() || locals.user.fullName;
		const email = data.get('email')?.toString().trim() || locals.user.email;
		const phone = data.get('phone')?.toString().trim();
		const address = data.get('address')?.toString().trim();
		const city = data.get('city')?.toString().trim();
		const postalCode = data.get('postalCode')?.toString().trim();
		const country = data.get('country')?.toString().trim() || 'United States';
		const notes = data.get('notes')?.toString().trim();
		const paymentMethod = data.get('paymentMethod')?.toString().trim() || 'Credit / Debit Card';
		const cartItemsJson = data.get('cartItemsJson')?.toString();

		// Basic validation
		if (!fullName || !email || !address || !city || !postalCode) {
			return fail(400, {
				error: 'Please fill in all required shipping address fields.',
				values: { fullName, email, phone, address, city, postalCode, country, notes }
			});
		}

		if (!cartItemsJson) {
			return fail(400, {
				error: 'No items in cart to checkout.',
				values: { fullName, email, phone, address, city, postalCode, country, notes }
			});
		}

		let items: CartItem[] = [];
		try {
			items = JSON.parse(cartItemsJson);
		} catch {
			return fail(400, {
				error: 'Invalid cart payload format.',
				values: { fullName, email, phone, address, city, postalCode, country, notes }
			});
		}

		if (!Array.isArray(items) || items.length === 0) {
			return fail(400, {
				error: 'Your bag is empty. Please add items before checking out.',
				values: { fullName, email, phone, address, city, postalCode, country, notes }
			});
		}

		const customer: CustomerInfo = {
			fullName,
			email,
			phone: phone || '',
			address,
			city,
			postalCode,
			country,
			notes
		};

		// Authoritative server-side stock deduction and order generation
		const result = await orderService.createOrder(customer, items, paymentMethod);

		if (!result.success || !result.order) {
			return fail(400, {
				error: result.errors?.join(' ') || 'Checkout failed. Please review your bag and try again.',
				values: { fullName, email, phone, address, city, postalCode, country, notes }
			});
		}

		// Success! Redirect to order receipt page
		throw redirect(303, `/orders/${result.order.id}`);
	}
};
