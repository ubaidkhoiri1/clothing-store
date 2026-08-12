<script lang="ts">
	import { toast } from '$lib/state/toast.svelte';
</script>

{#if toast.toasts.length > 0}
	<div class="toast-container" aria-live="polite" aria-atomic="true">
		{#each toast.toasts as item (item.id)}
			<div class="toast-card toast-{item.type}">
				<div class="toast-icon">
					{#if item.type === 'success'}
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
							<polyline points="20 6 9 17 4 12"></polyline>
						</svg>
					{:else if item.type === 'error'}
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="15" y1="9" x2="9" y2="15"></line>
							<line x1="9" y1="9" x2="15" y2="15"></line>
						</svg>
					{:else}
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="12" y1="16" x2="12" y2="12"></line>
							<line x1="12" y1="8" x2="12.01" y2="8"></line>
						</svg>
					{/if}
				</div>
				<p class="toast-text">{item.message}</p>
				<button class="toast-close" onclick={() => toast.remove(item.id)} aria-label="Close notification">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>
		{/each}
	</div>
{/if}

<style>
	.toast-container {
		position: fixed;
		bottom: 1.5rem;
		right: 1.5rem;
		z-index: 1000;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		max-width: 380px;
		width: calc(100vw - 3rem);
		pointer-events: none;
	}

	.toast-card {
		pointer-events: auto;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.875rem 1rem;
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-radius: var(--radius-sm);
		box-shadow: var(--shadow-lg);
		font-size: 0.875rem;
		animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.toast-success {
		border-left: 3px solid #22c55e;
	}

	.toast-error {
		border-left: 3px solid #ef4444;
	}

	.toast-info {
		border-left: 3px solid #3b82f6;
	}

	.toast-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.toast-text {
		flex: 1;
		line-height: 1.4;
		font-weight: 500;
	}

	.toast-close {
		color: var(--text-light);
		padding: 0.25rem;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: color 0.15s ease;
	}

	.toast-close:hover {
		color: #ffffff;
	}

	@keyframes slideUp {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
