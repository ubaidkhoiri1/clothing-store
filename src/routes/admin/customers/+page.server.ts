import { authService } from '$lib/server/services/authService';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const customers = await authService.getAllCustomers();

	return {
		customers
	};
};
