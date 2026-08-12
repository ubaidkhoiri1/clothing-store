import { authService } from '$lib/server/services/authService';
import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	const sessionId = cookies.get('session_id');
	if (sessionId) {
		await authService.deleteSession(sessionId);
		cookies.delete('session_id', { path: '/' });
	}
	throw redirect(303, '/login');
};

export const actions: Actions = {
	default: async ({ cookies }) => {
		const sessionId = cookies.get('session_id');
		if (sessionId) {
			await authService.deleteSession(sessionId);
			cookies.delete('session_id', { path: '/' });
		}
		throw redirect(303, '/login');
	}
};
