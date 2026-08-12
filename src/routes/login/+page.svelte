<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let email = $state('');
	let password = $state('');
	let isSubmitting = $state(false);

	$effect(() => {
		if (form?.values?.email) {
			email = form.values.email;
		}
	});

	function fillCredentials(demoEmail: string, demoPass: string) {
		email = demoEmail;
		password = demoPass;
	}
</script>

<svelte:head>
	<title>Sign In | ATELIER STUDIO</title>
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
				<h1 class="auth-title">Sign In to Your Account</h1>
				<p class="auth-subtitle">
					{#if data.redirectTo === '/checkout'}
						Please sign in to your client account to complete your express checkout.
					{:else}
						Access your client orders, bag, or manage the garment store catalog.
					{/if}
				</p>
			</div>

			{#if data.redirectTo === '/checkout'}
				<div class="checkout-notice-banner" role="status">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
						<line x1="3" y1="6" x2="21" y2="6"></line>
						<path d="M16 10a4 4 0 0 1-8 0"></path>
					</svg>
					<span>Sign in to confirm your items and shipping details.</span>
				</div>
			{/if}

			<!-- Success Alert after reset -->
			{#if data.resetSuccess}
				<div class="success-banner" role="alert">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
						<polyline points="22 4 12 14.01 9 11.01"></polyline>
					</svg>
					<span>Password has been successfully updated. Please sign in with your new credentials.</span>
				</div>
			{/if}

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

			<!-- Login Form -->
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
				<input type="hidden" name="redirectTo" value={data.redirectTo} />

				<div class="form-group">
					<label for="email" class="form-label">Email Address</label>
					<input
						type="email"
						id="email"
						name="email"
						bind:value={email}
						placeholder="name@atelier.studio"
						required
						class="form-input"
					/>
				</div>

				<div class="form-group">
					<div class="label-row">
						<label for="password" class="form-label">Password</label>
						<a href="/forgot-password" class="forgot-link">Forgot Password?</a>
					</div>
					<input
						type="password"
						id="password"
						name="password"
						bind:value={password}
						placeholder="••••••••••••"
						required
						class="form-input"
					/>
				</div>

				<button type="submit" class="btn btn-primary submit-auth-btn" disabled={isSubmitting}>
					{#if isSubmitting}
						<span>Authenticating...</span>
					{:else}
						<span>Sign In</span>
					{/if}
				</button>
			</form>

			<!-- Quick 1-Click Demo Accounts -->
			<div class="demo-accounts-section">
				<span class="demo-label">Quick 1-Click Demo Login</span>
				<div class="demo-grid">
					<button
						type="button"
						class="demo-card admin-demo"
						onclick={() => fillCredentials('admin@atelier.studio', 'adminpassword123')}
					>
						<div class="demo-role-badge admin">Role: ADMIN</div>
						<div class="demo-email">admin@atelier.studio</div>
						<div class="demo-hint">Click to Auto-fill Admin</div>
					</button>

					<button
						type="button"
						class="demo-card customer-demo"
						onclick={() => fillCredentials('customer@atelier.studio', 'customerpassword123')}
					>
						<div class="demo-role-badge customer">Role: CUSTOMER</div>
						<div class="demo-email">customer@atelier.studio</div>
						<div class="demo-hint">Click to Auto-fill Customer</div>
					</button>
				</div>
			</div>

			<!-- Footer Links -->
			<div class="auth-footer">
				<p>
					Don't have an account yet?
					<a href="/register{data.redirectTo ? `?redirectTo=${encodeURIComponent(data.redirectTo)}` : ''}" class="auth-link">Create Account</a>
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

	.checkout-notice-banner {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		background: #eff6ff;
		border: 1px solid #bfdbfe;
		color: #1d4ed8;
		padding: 0.875rem 1rem;
		border-radius: var(--radius-md);
		margin-bottom: 1.5rem;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.35;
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

	.success-banner {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
		color: #15803d;
		padding: 0.875rem 1rem;
		border-radius: var(--radius-md);
		margin-bottom: 1.5rem;
		font-size: 0.8125rem;
		font-weight: 500;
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

	.forgot-link {
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
	}

	.forgot-link:hover {
		color: var(--text-primary);
		text-decoration: underline;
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

	.label-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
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

	/* Demo Accounts */
	.demo-accounts-section {
		margin-top: 2rem;
		padding-top: 1.75rem;
		border-top: 1px dashed var(--border-default);
	}

	.demo-label {
		display: block;
		font-size: 0.6875rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--text-muted);
		text-align: center;
		margin-bottom: 1rem;
	}

	.demo-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.demo-card {
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 0.75rem;
		text-align: left;
		cursor: pointer;
		transition: all var(--duration-fast) ease;
	}

	.demo-card:hover {
		border-color: var(--border-focus);
		background: #ffffff;
		transform: translateY(-1px);
		box-shadow: var(--shadow-sm);
	}

	.demo-role-badge {
		font-size: 0.625rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		display: inline-block;
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		margin-bottom: 0.375rem;
	}

	.demo-role-badge.admin {
		background: #fef3c7;
		color: #92400e;
	}

	.demo-role-badge.customer {
		background: #eff6ff;
		color: #1e40af;
	}

	.demo-email {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.demo-hint {
		font-size: 0.6875rem;
		color: var(--text-muted);
		margin-top: 0.25rem;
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
</style>
