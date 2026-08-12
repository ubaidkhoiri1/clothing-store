<script lang="ts">
	import { cart } from '$lib/state/cart.svelte';
	import { page } from '$app/state';

	let isMobileMenuOpen = $state(false);

	const navLinks = [
		{ name: 'Shop All', href: '/products' },
		{ name: 'Men', href: '/products?category=men' },
		{ name: 'Women', href: '/products?category=women' },
		{ name: 'Outerwear', href: '/products?category=outerwear' },
		{ name: 'Accessories', href: '/products?category=accessories' }
	];

	function closeMobileMenu() {
		isMobileMenuOpen = false;
	}
</script>

<header class="navbar-header">
	<div class="container navbar-container">
		<!-- Mobile Menu Toggle Button -->
		<button
			class="mobile-menu-toggle"
			onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
			aria-label="Toggle navigation menu"
			aria-expanded={isMobileMenuOpen}
		>
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				{#if isMobileMenuOpen}
					<line x1="18" y1="6" x2="6" y2="18"></line>
					<line x1="6" y1="6" x2="18" y2="18"></line>
				{:else}
					<line x1="3" y1="12" x2="21" y2="12"></line>
					<line x1="3" y1="6" x2="21" y2="6"></line>
					<line x1="3" y1="18" x2="21" y2="18"></line>
				{/if}
			</svg>
		</button>

		<!-- Brand / Logo -->
		<a href="/" class="brand-logo" onclick={closeMobileMenu}>
			<span class="brand-name">ATELIER</span>
			<span class="brand-sub">STUDIO</span>
		</a>

		<!-- Desktop Navigation -->
		<nav class="desktop-nav" aria-label="Main Navigation">
			{#each navLinks as link}
				<a
					href={link.href}
					class="nav-link"
					class:active={page.url.pathname + page.url.search === link.href}
				>
					{link.name}
				</a>
			{/each}
		</nav>

		<!-- Right Actions -->
		<div class="navbar-actions">
			{#if page.data.user?.role === 'admin'}
				<a
					href="/admin/products"
					class="action-btn admin-btn"
					class:active={page.url.pathname.startsWith('/admin')}
					aria-label="Admin Dashboard"
					title="Admin Management"
				>
					<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<rect x="3" y="3" width="7" height="7"></rect>
						<rect x="14" y="3" width="7" height="7"></rect>
						<rect x="14" y="14" width="7" height="7"></rect>
						<rect x="3" y="14" width="7" height="7"></rect>
					</svg>
					<span class="admin-dot" title="Admin Active"></span>
				</a>
			{/if}

			<a href="/products" class="action-btn" aria-label="Search catalog">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
			</a>

			{#if page.data.user}
				<div class="user-menu-wrapper">
					<a href="/account" class="user-greeting-link" title="My Account ({page.data.user.email})">
						<span class="user-greeting">
							{page.data.user.fullName.split(' ')[0]}
							{#if page.data.user.role === 'admin'}
								<span class="user-role-tag">ADMIN</span>
							{/if}
						</span>
					</a>
					<a href="/logout" data-sveltekit-reload class="sign-out-link" title="Sign Out">
						<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
							<polyline points="16 17 21 12 16 7"></polyline>
							<line x1="21" y1="12" x2="9" y2="12"></line>
						</svg>
					</a>
				</div>
			{:else}
				<a href="/login" class="sign-in-btn" aria-label="Sign In">
					<span>Sign In</span>
				</a>
			{/if}

			<button
				class="action-btn cart-btn"
				onclick={() => cart.openDrawer()}
				aria-label="Shopping bag containing {cart.totalItemsCount} items"
			>
				<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
					<line x1="3" y1="6" x2="21" y2="6"></line>
					<path d="M16 10a4 4 0 0 1-8 0"></path>
				</svg>
				{#if cart.totalItemsCount > 0}
					<span class="cart-badge">{cart.totalItemsCount}</span>
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Menu Overlay -->
	{#if isMobileMenuOpen}
		<div class="mobile-nav-menu" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
			<div class="mobile-nav-inner">
				<nav class="mobile-links">
					{#each navLinks as link}
						<a href={link.href} class="mobile-link" onclick={closeMobileMenu}>
							{link.name}
						</a>
					{/each}
					<div class="mobile-nav-divider"></div>
					{#if page.data.user}
						<div class="mobile-user-info">
							<span>Signed in as <strong>{page.data.user.fullName}</strong> ({page.data.user.role})</span>
						</div>
						<a href="/account" class="mobile-link" onclick={closeMobileMenu}>
							My Account & Orders
						</a>
						{#if page.data.user.role === 'admin'}
							<a href="/admin/dashboard" class="mobile-link" onclick={closeMobileMenu}>
								Admin Dashboard
							</a>
						{/if}
						<a href="/logout" data-sveltekit-reload class="mobile-link sign-out-mobile" onclick={closeMobileMenu}>
							Sign Out
						</a>
					{:else}
						<a href="/login" class="mobile-link" onclick={closeMobileMenu}>
							Sign In / Register
						</a>
					{/if}
					<div class="mobile-nav-divider"></div>
					<a href="/cart" class="mobile-link" onclick={closeMobileMenu}>
						Shopping Bag ({cart.totalItemsCount})
					</a>
				</nav>
			</div>
		</div>
	{/if}
</header>

<style>
	.navbar-header {
		position: sticky;
		top: 0;
		z-index: 100;
		background: rgba(250, 250, 249, 0.92);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border-subtle);
		transition: background var(--duration-normal) ease;
	}

	.navbar-container {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 4.5rem;
	}

	.brand-logo {
		display: flex;
		align-items: baseline;
		gap: 0.375rem;
		text-decoration: none;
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

	.desktop-nav {
		display: none;
		align-items: center;
		gap: 2rem;
	}

	@media (min-width: 860px) {
		.desktop-nav {
			display: flex;
		}
	}

	.nav-link {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-secondary);
		letter-spacing: 0.02em;
		position: relative;
		padding: 0.5rem 0;
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--text-primary);
	}

	.nav-link.active::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 2px;
		background-color: var(--text-primary);
		border-radius: 1px;
	}

	.navbar-actions {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.action-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		color: var(--text-primary);
		border-radius: var(--radius-full);
		transition: background var(--duration-fast) ease;
		position: relative;
	}

	.action-btn:hover {
		background-color: var(--bg-muted);
	}

	.admin-btn {
		position: relative;
	}

	.admin-btn.active {
		background-color: var(--bg-muted);
		color: #18181b;
	}

	.admin-dot {
		position: absolute;
		top: 6px;
		right: 6px;
		width: 7px;
		height: 7px;
		background: #d97706;
		border-radius: var(--radius-full);
	}

	.user-menu-wrapper {
		display: none;
		align-items: center;
		gap: 0.5rem;
		padding: 0.25rem 0.5rem 0.25rem 0.75rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-full);
		border: 1px solid var(--border-subtle);
	}

	@media (min-width: 640px) {
		.user-menu-wrapper {
			display: flex;
		}
	}

	.user-greeting-link {
		text-decoration: none;
		color: inherit;
		display: flex;
		align-items: center;
	}

	.user-greeting-link:hover .user-greeting {
		text-decoration: underline;
	}

	.user-greeting {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		display: flex;
		align-items: center;
		gap: 0.375rem;
	}

	.user-role-tag {
		font-size: 0.625rem;
		font-weight: 700;
		padding: 0.1rem 0.35rem;
		background: #fef3c7;
		color: #92400e;
		border-radius: var(--radius-sm);
		letter-spacing: 0.05em;
	}

	.sign-out-link {
		color: var(--text-muted);
		display: flex;
		align-items: center;
		padding: 0.25rem;
		border-radius: var(--radius-full);
		transition: all var(--duration-fast) ease;
	}

	.sign-out-link:hover {
		color: #dc2626;
		background: #fef2f2;
	}

	.sign-in-btn {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		padding: 0.45rem 0.875rem;
		border-radius: var(--radius-full);
		border: 1px solid var(--border-default);
		background: transparent;
		transition: all var(--duration-fast) ease;
	}

	.sign-in-btn:hover {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	.mobile-user-info {
		font-size: 0.875rem;
		color: var(--text-secondary);
		padding: 0.25rem 0;
	}

	.sign-out-mobile {
		color: #dc2626 !important;
	}

	.cart-badge {
		position: absolute;
		top: 4px;
		right: 4px;
		background-color: var(--bg-dark);
		color: var(--text-inverse);
		font-size: 0.675rem;
		font-weight: 700;
		width: 1.125rem;
		height: 1.125rem;
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.mobile-menu-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		color: var(--text-primary);
	}

	@media (min-width: 860px) {
		.mobile-menu-toggle {
			display: none;
		}
	}

	/* Mobile Menu */
	.mobile-nav-menu {
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		background: var(--bg-surface);
		border-bottom: 1px solid var(--border-default);
		box-shadow: var(--shadow-lg);
		animation: slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.mobile-nav-inner {
		padding: 1.5rem;
	}

	.mobile-links {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.mobile-link {
		font-size: 1.125rem;
		font-weight: 500;
		color: var(--text-primary);
		padding: 0.5rem 0;
	}

	.mobile-nav-divider {
		height: 1px;
		background: var(--border-subtle);
		margin: 0.5rem 0;
	}

	@keyframes slideDown {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
