import { authService } from '$lib/server/services/authService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.user) {
		throw redirect(303, locals.user.role === 'admin' ? '/admin/dashboard' : '/account');
	}
	return {
		redirectTo: url.searchParams.get('redirectTo') || ''
	};
};

export const actions: Actions = {
	default: async ({ request, cookies, url }) => {
		const data = await request.formData();
		const fullName = data.get('fullName')?.toString().trim();
		const email = data.get('email')?.toString().trim();
		const password = data.get('password')?.toString();
		const rawRedirect = url.searchParams.get('redirectTo') || data.get('redirectTo')?.toString() || '';

		if (!fullName || !email || !password) {
			return fail(400, {
				error: 'Please fill in all fields.',
				values: { fullName, email }
			});
		}

		if (password.length < 6) {
			return fail(400, {
				error: 'Password must be at least 6 characters.',
				values: { fullName, email }
			});
		}

		const result = await authService.registerUser({
			fullName,
			email,
			password,
			role: 'customer'
		});

		if (!result.success || !result.user) {
			return fail(400, {
				error: result.error || 'Failed to create account.',
				values: { fullName, email }
			});
		}

		// Automatically log in
		const session = await authService.createSession(result.user.id);
		cookies.set('session_id', session.id, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: 30 * 24 * 60 * 60
		});

		const destination = rawRedirect && !rawRedirect.startsWith('/admin') && rawRedirect.startsWith('/')
			? rawRedirect
			: '/account';

		throw redirect(303, destination);
	}
};
