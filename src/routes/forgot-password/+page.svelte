<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();

	let email = $state('');
	let isSubmitting = $state(false);

	$effect(() => {
		if (form?.values?.email) {
			email = form.values.email;
		}
	});
</script>

<svelte:head>
	<title>Reset Access Password | ATELIER STUDIO</title>
</svelte:head>

<div class="auth-page">
	<div class="container container-auth">
		<div class="auth-card">
			<!-- Header -->
			<div class="auth-header">
				<a href="/" class="auth-brand">
					<span class="brand-name">ATELIER</span>
					<span class="brand-sub">STUDIO</span>
				</a>
				<h1 class="auth-title">Password Recovery</h1>
				<p class="auth-subtitle">
					Enter your registered client or administrator email to initiate credential reset.
				</p>
			</div>

			<!-- Success Notification -->
			{#if form?.success && form?.token}
				<div class="success-box">
					<div class="success-icon">✓</div>
					<h2 class="success-title">Reset Link Generated</h2>
					<p class="success-desc">
						A secure recovery token has been created for <strong>{form.email}</strong>.
					</p>
					
					<div class="demo-reset-action">
						<span class="demo-notice">Local Development Dispatch:</span>
						<a href="/reset-password?token={form.token}" class="btn btn-primary btn-sm reset-link-btn">
							Open Password Reset Page ➔
						</a>
					</div>
				</div>
			{:else}
				<!-- Error Alert -->
				{#if form?.error}
					<div class="error-banner" role="alert">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<circle cx="12" cy="12" r="10"></circle>
							<line x1="12" y1="8" x2="12" y2="12"></line>
							<line x1="12" y1="16" x2="12.01" y2="16"></line>
						</svg>
						<span>{form.error}</span>
					</div>
				{/if}

				<!-- Forgot Form -->
				<form
					method="POST"
					class="auth-form"
					use:enhance={() => {
						isSubmitting = true;
						return async ({ update }) => {
							isSubmitting = false;
							await update();
						};
					}}
				>
					<div class="form-group">
						<label for="email" class="form-label">Registered Email Address</label>
						<input
							type="email"
							id="email"
							name="email"
							bind:value={email}
							placeholder="admin@atelier.studio or customer@atelier.studio"
							required
							class="form-input"
						/>
					</div>

					<button type="submit" class="btn btn-primary submit-auth-btn" disabled={isSubmitting}>
						{#if isSubmitting}
							<span>Generating Recovery Link...</span>
						{:else}
							<span>Send Recovery Instructions</span>
						{/if}
					</button>
				</form>
			{/if}

			<!-- Footer -->
			<div class="auth-footer">
				<p>
					Remember your password?
					<a href="/login" class="auth-link">Return to Sign In</a>
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.auth-page {
		padding: 4rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 4.5rem);
		display: flex;
		align-items: center;
	}

	.container-auth {
		max-width: 480px;
	}

	.auth-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 2.5rem 2rem;
		box-shadow: var(--shadow-md);
	}

	.auth-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.auth-brand {
		display: inline-flex;
		align-items: baseline;
		gap: 0.375rem;
		text-decoration: none;
		margin-bottom: 1.25rem;
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--text-primary);
	}

	.brand-sub {
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.25em;
		color: var(--text-muted);
	}

	.auth-title {
		font-family: var(--font-serif);
		font-size: 1.75rem;
		font-weight: 400;
		color: var(--text-primary);
		margin-bottom: 0.5rem;
	}

	.auth-subtitle {
		font-size: 0.875rem;
		color: var(--text-secondary);
		line-height: 1.4;
	}

	.error-banner {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		background: #fef2f2;
		border: 1px solid #fecaca;
		color: #b91c1c;
		padding: 0.875rem 1rem;
		border-radius: var(--radius-md);
		margin-bottom: 1.5rem;
		font-size: 0.8125rem;
		font-weight: 500;
	}

	.auth-form {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	.form-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.submit-auth-btn {
		width: 100%;
		height: 2.875rem;
		font-size: 0.9375rem;
		margin-top: 0.5rem;
	}

	.auth-footer {
		margin-top: 1.75rem;
		text-align: center;
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.auth-link {
		color: var(--text-primary);
		font-weight: 600;
		text-decoration: underline;
		margin-left: 0.25rem;
	}

	.success-box {
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
		border-radius: var(--radius-md);
		padding: 1.5rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.success-icon {
		width: 2.5rem;
		height: 2.5rem;
		background: #22c55e;
		color: #ffffff;
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.25rem;
		font-weight: 700;
	}

	.success-title {
		font-family: var(--font-serif);
		font-size: 1.25rem;
		font-weight: 500;
		color: #15803d;
	}

	.success-desc {
		font-size: 0.875rem;
		color: #166534;
		line-height: 1.4;
	}

	.demo-reset-action {
		margin-top: 0.5rem;
		width: 100%;
		padding-top: 1rem;
		border-top: 1px solid #dcfce7;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.demo-notice {
		font-size: 0.6875rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #15803d;
	}

	.reset-link-btn {
		width: 100%;
		text-decoration: none;
	}
</style>
