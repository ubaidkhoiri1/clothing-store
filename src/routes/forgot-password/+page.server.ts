import { authService } from '$lib/server/services/authService';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) {
		throw redirect(303, locals.user.role === 'admin' ? '/admin/dashboard' : '/account');
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const email = data.get('email')?.toString().trim();

		if (!email) {
			return fail(400, {
				error: 'Please provide your registered email address.',
				values: { email }
			});
		}

		const result = await authService.createPasswordResetToken(email);

		if (!result.success || !result.token) {
			return fail(400, {
				error: result.error || 'Unable to generate reset link.',
				values: { email }
			});
		}

		return {
			success: true,
			email,
			token: result.token
		};
	}
};
