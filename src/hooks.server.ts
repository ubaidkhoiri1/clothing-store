import { authService } from '$lib/server/services/authService';
import { error, redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const sessionId = event.cookies.get('session_id');

	if (sessionId) {
		const user = await authService.validateSession(sessionId);
		event.locals.user = user;
		if (!user) {
			// Auto-purge stale or expired session cookie
			event.cookies.delete('session_id', { path: '/' });
		}
	} else {
		event.locals.user = null;
	}

	// Protect Admin routes
	if (event.url.pathname.startsWith('/admin')) {
		if (!event.locals.user) {
			const redirectTo = event.url.pathname + event.url.search;
			throw redirect(303, `/login?redirectTo=${encodeURIComponent(redirectTo)}`);
		}

		if (event.locals.user.role !== 'admin') {
			throw error(403, {
				message: 'Access Denied: You do not have administrator permissions to access this area.'
			});
		}
	}

	return resolve(event);
};
