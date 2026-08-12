import { authService } from '$lib/server/services/authService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, locals }) => {
	if (locals.user) {
		throw redirect(303, locals.user.role === 'admin' ? '/admin/dashboard' : '/account');
	}

	const token = url.searchParams.get('token') || '';

	if (!token) {
		return {
			valid: false,
			error: 'No reset token provided. Please request a new recovery link.'
		};
	}

	const validation = await authService.validateResetToken(token);

	return {
		valid: validation.valid,
		error: validation.error || '',
		token,
		email: validation.email || ''
	};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const token = data.get('token')?.toString().trim();
		const password = data.get('password')?.toString();
		const confirmPassword = data.get('confirmPassword')?.toString();

		if (!token) {
			return fail(400, { error: 'Invalid or missing recovery token.' });
		}

		if (!password || !confirmPassword) {
			return fail(400, { error: 'Please enter and confirm your new password.' });
		}

		if (password !== confirmPassword) {
			return fail(400, { error: 'Passwords do not match. Please try again.' });
		}

		if (password.length < 6) {
			return fail(400, { error: 'Password must be at least 6 characters.' });
		}

		const result = await authService.resetPasswordWithToken(token, password);

		if (!result.success) {
			return fail(400, { error: result.error || 'Failed to update password.' });
		}

		throw redirect(303, '/login?resetSuccess=1');
	}
};
