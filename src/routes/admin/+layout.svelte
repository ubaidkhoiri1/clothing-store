<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	const adminNav = [
		{ name: 'Dashboard', href: '/admin/dashboard' },
		{ name: 'Garments', href: '/admin/products' },
		{ name: 'Orders', href: '/admin/orders' },
		{ name: 'Inventory', href: '/admin/inventory' },
		{ name: 'Customers', href: '/admin/customers' },
		{ name: 'Account', href: '/admin/account' }
	];

	let isMobileAdminMenuOpen = $state(false);
</script>

<div class="admin-shell">
	<!-- Dedicated Single Admin Header -->
	<header class="admin-header">
		<div class="container admin-header-container">
			<!-- Brand Section -->
			<div class="admin-brand-section">
				<a href="/admin/dashboard" class="admin-logo">
					<span class="logo-main">ATELIER</span>
					<span class="logo-badge">ADMIN CONSOLE</span>
				</a>
				<a href="/" class="storefront-link" target="_blank" title="Open public storefront in new tab">
					<span>Storefront</span>
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
						<polyline points="15 3 21 3 21 9"></polyline>
						<line x1="10" y1="14" x2="21" y2="3"></line>
					</svg>
				</a>
			</div>

			<!-- Center Admin Navigation Links -->
			<nav class="admin-desktop-nav" aria-label="Admin Navigation">
				{#each adminNav as item}
					<a
						href={item.href}
						class="admin-nav-item"
						class:active={page.url.pathname === item.href || (item.href !== '/admin/dashboard' && page.url.pathname.startsWith(item.href))}
					>
						{item.name}
					</a>
				{/each}
			</nav>

			<!-- Right Actions -->
			<div class="admin-actions">
				<a href="/admin/products/new" class="btn btn-primary btn-sm new-garment-btn">
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
						<line x1="12" y1="5" x2="12" y2="19"></line>
						<line x1="5" y1="12" x2="19" y2="12"></line>
					</svg>
					<span>New Garment</span>
				</a>

				{#if page.data.user}
					<div class="admin-user-pill">
						<a href="/admin/account" class="admin-account-link" title="Admin Account & Security Settings ({page.data.user.email})">
							<span class="admin-user-name">
								{page.data.user.fullName.split(' ')[0]}
							</span>
							<span class="admin-role-badge">ADMIN</span>
						</a>
						<a href="/logout" data-sveltekit-reload class="admin-logout-btn" title="Sign Out">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
								<polyline points="16 17 21 12 16 7"></polyline>
								<line x1="21" y1="12" x2="9" y2="12"></line>
							</svg>
						</a>
					</div>
				{:else}
					<a href="/login?redirectTo=/admin/dashboard" class="btn btn-outline btn-sm">
						Sign In
					</a>
				{/if}

				<!-- Mobile Toggle -->
				<button
					class="mobile-admin-toggle"
					onclick={() => (isMobileAdminMenuOpen = !isMobileAdminMenuOpen)}
					aria-label="Toggle Admin Menu"
				>
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						{#if isMobileAdminMenuOpen}
							<line x1="18" y1="6" x2="6" y2="18"></line>
							<line x1="6" y1="6" x2="18" y2="18"></line>
						{:else}
							<line x1="3" y1="12" x2="21" y2="12"></line>
							<line x1="3" y1="6" x2="21" y2="6"></line>
							<line x1="3" y1="18" x2="21" y2="18"></line>
						{/if}
					</svg>
				</button>
			</div>
		</div>

		<!-- Mobile Admin Dropdown Menu -->
		{#if isMobileAdminMenuOpen}
			<div class="mobile-admin-drawer">
				<div class="container mobile-admin-inner">
					{#each adminNav as item}
						<a
							href={item.href}
							class="mobile-admin-link"
							class:active={page.url.pathname === item.href || (item.href !== '/admin/dashboard' && page.url.pathname.startsWith(item.href))}
							onclick={() => (isMobileAdminMenuOpen = false)}
						>
							{item.name}
						</a>
					{/each}
					<div class="mobile-admin-divider"></div>
					{#if page.data.user}
						<a href="/admin/account" class="mobile-admin-link" onclick={() => (isMobileAdminMenuOpen = false)}>
							My Admin Account & Security
						</a>
						<a href="/" class="mobile-admin-link" target="_blank" onclick={() => (isMobileAdminMenuOpen = false)}>
							View Storefront ↗
						</a>
						<a href="/logout" data-sveltekit-reload class="mobile-admin-link text-danger" onclick={() => (isMobileAdminMenuOpen = false)}>
							Sign Out
						</a>
					{:else}
						<a href="/login?redirectTo=/admin/dashboard" class="mobile-admin-link" onclick={() => (isMobileAdminMenuOpen = false)}>
							Sign In
						</a>
					{/if}
				</div>
			</div>
		{/if}
	</header>

	<!-- Admin Page Body -->
	<main class="admin-main">
		{@render children()}
	</main>

	<!-- Admin Dedicated Footer -->
	<footer class="admin-footer">
		<div class="container admin-footer-container">
			<span class="admin-footer-left">
				ATELIER STUDIO Enterprise Operations • SQLite Engine Active
			</span>
			{#if page.data.user}
				<span class="admin-footer-right">
					Authenticated as {page.data.user.email} ({page.data.user.role})
				</span>
			{/if}
		</div>
	</footer>
</div>

<style>
	.admin-shell {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		background: var(--bg-primary);
	}

	.admin-header {
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(12px);
		color: var(--text-primary);
		position: sticky;
		top: 0;
		z-index: 100;
		border-bottom: 1px solid var(--border-subtle);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
	}

	.admin-header-container {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 4.5rem;
		gap: 1.5rem;
	}

	.admin-brand-section {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.admin-logo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: var(--text-primary);
	}

	.logo-main {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--text-primary);
	}

	.logo-badge {
		font-size: 0.5625rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		background: #f4f4f5;
		color: #3f3f46;
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
	}

	.storefront-link {
		display: none;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		padding: 0.3rem 0.6rem;
		border-radius: var(--radius-sm);
		background: var(--bg-primary);
		border: 1px solid var(--border-subtle);
		transition: all var(--duration-fast) ease;
	}

	@media (min-width: 900px) {
		.storefront-link {
			display: inline-flex;
		}
	}

	.storefront-link:hover {
		color: var(--text-primary);
		background: #eae9e5;
	}

	/* Center Desktop Navigation */
	.admin-desktop-nav {
		display: none;
		align-items: center;
		gap: 0.375rem;
	}

	@media (min-width: 768px) {
		.admin-desktop-nav {
			display: flex;
		}
	}

	.admin-nav-item {
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.02em;
		color: var(--text-secondary);
		text-decoration: none;
		padding: 0.45rem 0.875rem;
		border-radius: var(--radius-md);
		transition: all var(--duration-fast) ease;
	}

	.admin-nav-item:hover {
		color: var(--text-primary);
		background: #f4f4f5;
	}

	.admin-nav-item.active {
		color: #ffffff;
		background: var(--text-primary);
		font-weight: 600;
	}

	/* Right Actions */
	.admin-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.new-garment-btn {
		background: var(--text-primary);
		color: #ffffff;
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		font-size: 0.8125rem;
		font-weight: 600;
		white-space: nowrap;
	}

	.new-garment-btn:hover {
		background: #27272a;
	}

	.admin-user-pill {
		display: none;
		align-items: center;
		gap: 0.5rem;
		padding: 0.25rem 0.5rem 0.25rem 0.75rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-full);
	}

	@media (min-width: 640px) {
		.admin-user-pill {
			display: flex;
		}
	}

	.admin-account-link {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		text-decoration: none;
		color: inherit;
	}

	.admin-account-link:hover .admin-user-name {
		text-decoration: underline;
	}

	.admin-user-name {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.admin-role-badge {
		font-size: 0.5625rem;
		font-weight: 700;
		padding: 0.1rem 0.35rem;
		background: #fef3c7;
		color: #92400e;
		border-radius: var(--radius-sm);
		letter-spacing: 0.05em;
	}

	.admin-logout-btn {
		color: var(--text-secondary);
		display: flex;
		align-items: center;
		padding: 0.2rem;
		border-radius: var(--radius-full);
		transition: all var(--duration-fast) ease;
	}

	.admin-logout-btn:hover {
		color: #ef4444;
		background: #fee2e2;
	}

	.mobile-admin-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		background: none;
		border: none;
		color: var(--text-primary);
		cursor: pointer;
		padding: 0.25rem;
	}

	@media (min-width: 768px) {
		.mobile-admin-toggle {
			display: none;
		}
	}

	/* Mobile Drawer */
	.mobile-admin-drawer {
		background: #ffffff;
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
		padding: 1rem 0;
	}

	.mobile-admin-inner {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.mobile-admin-link {
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		padding: 0.375rem 0;
	}

	.mobile-admin-link:hover,
	.mobile-admin-link.active {
		color: var(--text-primary);
		font-weight: 600;
	}

	.mobile-admin-divider {
		height: 1px;
		background: var(--border-subtle);
		margin: 0.25rem 0;
	}

	.text-danger {
		color: #ef4444 !important;
	}

	/* Main */
	.admin-main {
		flex: 1;
	}

	/* Footer */
	.admin-footer {
		background: #ffffff;
		color: var(--text-secondary);
		border-top: 1px solid var(--border-subtle);
		padding: 1.25rem 0;
		font-size: 0.75rem;
	}

	.admin-footer-container {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		align-items: center;
		justify-content: space-between;
	}

	@media (min-width: 640px) {
		.admin-footer-container {
			flex-direction: row;
		}
	}
</style>
