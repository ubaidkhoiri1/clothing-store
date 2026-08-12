import { authService } from '$lib/server/services/authService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.user) {
		const rawRedirect = url.searchParams.get('redirectTo');
		if (locals.user.role === 'admin') {
			const target = rawRedirect && rawRedirect.startsWith('/admin') ? rawRedirect : '/admin/dashboard';
			throw redirect(303, target);
		} else {
			const target = rawRedirect && !rawRedirect.startsWith('/admin') && rawRedirect.startsWith('/') ? rawRedirect : '/account';
			throw redirect(303, target);
		}
	}

	return {
		redirectTo: url.searchParams.get('redirectTo') || '',
		resetSuccess: url.searchParams.get('resetSuccess') === '1'
	};
};

export const actions: Actions = {
	default: async ({ request, cookies, url }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString().trim();
		const password = data.get('password')?.toString();
		const rawRedirect = url.searchParams.get('redirectTo') || data.get('redirectTo')?.toString() || '';

		if (!email || !password) {
			return fail(400, {
				error: 'Please enter both email and password.',
				values: { email }
			});
		}

		const result = await authService.loginUser({ email, password });

		if (!result.success || !result.sessionId || !result.user) {
			return fail(400, {
				error: result.error || 'Invalid email or password.',
				values: { email }
			});
		}

		// Set secure HTTP-only session cookie
		cookies.set('session_id', result.sessionId, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			maxAge: 30 * 24 * 60 * 60 // 30 days
		});

		// Smart role-aware redirect destination
		let destination = '/';
		if (result.user.role === 'admin') {
			destination = rawRedirect && rawRedirect.startsWith('/admin') ? rawRedirect : '/admin/dashboard';
		} else {
			// Customers must never be redirected to /admin
			destination = rawRedirect && !rawRedirect.startsWith('/admin') && rawRedirect.startsWith('/')
				? rawRedirect
				: '/account';
		}

		throw redirect(303, destination);
	}
};
