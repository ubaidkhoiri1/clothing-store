export interface ToastMessage {
	id: string;
	type: 'success' | 'error' | 'info';
	message: string;
	duration?: number;
}

class ToastState {
	toasts = $state<ToastMessage[]>([]);

	show(message: string, type: 'success' | 'error' | 'info' = 'success', duration = 3500) {
		const id = Math.random().toString(36).substring(2, 9);
		const toast: ToastMessage = { id, type, message, duration };

		this.toasts.push(toast);

		if (typeof window !== 'undefined') {
			setTimeout(() => {
				this.remove(id);
			}, duration);
		}
	}

	success(message: string) {
		this.show(message, 'success');
	}

	error(message: string) {
		this.show(message, 'error', 4500);
	}

	info(message: string) {
		this.show(message, 'info');
	}

	remove(id: string) {
		this.toasts = this.toasts.filter((t) => t.id !== id);
	}
}

export const toast = new ToastState();
