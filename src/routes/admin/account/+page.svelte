<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let isUpdating = $state(false);
	let currentPassword = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');

	function getInitials(name: string): string {
		return name
			.split(' ')
			.map((n) => n[0])
			.slice(0, 2)
			.join('')
			.toUpperCase();
	}
</script>

<svelte:head>
	<title>Admin Account & Security | ATELIER STUDIO</title>
</svelte:head>

<div class="admin-account-page">
	<div class="container">
		<!-- Header matching admin layout standards -->
		<header class="page-header">
			<div class="header-titles">
				<div class="admin-badge">ADMINISTRATION & SECURITY</div>
				<h1 class="page-title">Administrator Account</h1>
				<p class="page-desc">
					Manage administrative profile, session credentials, operational authority, and database security.
				</p>
			</div>

			<div class="header-summary-chips">
				<div class="summary-chip">
					<span class="chip-val">ADMIN</span>
					<span class="chip-lbl">Store Role</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">{data.stats.totalProducts}</span>
					<span class="chip-lbl">Garments</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">{data.stats.totalOrders}</span>
					<span class="chip-lbl">Orders</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">SQLITE</span>
					<span class="chip-lbl">Engine</span>
				</div>
			</div>
		</header>

		<!-- 4 KPI Overview Metric Cards matching Dashboard -->
		<section class="kpi-grid" aria-label="System Metrics Summary">
			<div class="kpi-card">
				<div class="kpi-icon-wrap">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
						<line x1="3" y1="6" x2="21" y2="6"></line>
						<path d="M16 10a4 4 0 0 1-8 0"></path>
					</svg>
				</div>
				<div class="kpi-content">
					<span class="kpi-label">Managed Garments</span>
					<span class="kpi-value">{data.stats.totalProducts}</span>
					<span class="kpi-sub">Active in catalog</span>
				</div>
			</div>

			<div class="kpi-card">
				<div class="kpi-icon-wrap">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
				</div>
				<div class="kpi-content">
					<span class="kpi-label">Order Lifetime</span>
					<span class="kpi-value">{data.stats.totalOrders}</span>
					<span class="kpi-sub">Processed transactions</span>
				</div>
			</div>

			<div class="kpi-card">
				<div class="kpi-icon-wrap">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
						<circle cx="9" cy="7" r="4"></circle>
						<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
						<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
					</svg>
				</div>
				<div class="kpi-content">
					<span class="kpi-label">Registered Clients</span>
					<span class="kpi-value">{data.stats.totalCustomers}</span>
					<span class="kpi-sub">Accounts in database</span>
				</div>
			</div>

			<div class="kpi-card">
				<div class="kpi-icon-wrap">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<line x1="12" y1="1" x2="12" y2="23"></line>
						<path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
					</svg>
				</div>
				<div class="kpi-content">
					<span class="kpi-label">Gross Revenue</span>
					<span class="kpi-value">${data.stats.totalRevenue.toLocaleString()}</span>
					<span class="kpi-sub">Calculated turnover</span>
				</div>
			</div>
		</section>

		<!-- 2-Column Content Layout -->
		<div class="content-grid">
			<!-- Left Column: Profile & Privileges -->
			<div class="grid-col">
				<!-- Administrator Profile Card -->
				<div class="panel-card">
					<div class="panel-header">
						<div class="avatar-circle">
							{getInitials(data.user.fullName)}
						</div>
						<div class="admin-main-meta">
							<h2 class="admin-title">{data.user.fullName}</h2>
							<span class="admin-email-text">{data.user.email}</span>
						</div>
						<span class="role-pill">SUPER ADMIN</span>
					</div>

					<div class="specs-grid">
						<div class="spec-row">
							<span class="spec-label">Admin Identifier</span>
							<span class="spec-value mono">{data.user.id}</span>
						</div>
						<div class="spec-row">
							<span class="spec-label">Authority Level</span>
							<span class="spec-value text-emerald">Store Administrator (Tier 1)</span>
						</div>
						<div class="spec-row">
							<span class="spec-label">Registered Since</span>
							<span class="spec-value">
								{new Date(data.user.createdAt).toLocaleDateString('en-US', {
									month: 'long',
									day: 'numeric',
									year: 'numeric'
								})}
							</span>
						</div>
						<div class="spec-row">
							<span class="spec-label">Active Storage</span>
							<span class="spec-value mono">SQLite (data/clothing_store.db)</span>
						</div>
					</div>
				</div>

				<!-- System Privileges Card -->
				<div class="panel-card">
					<div class="panel-title-row">
						<div class="panel-icon-wrap">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
							</svg>
						</div>
						<div>
							<h3 class="panel-heading">System Security & Permissions</h3>
							<p class="panel-sub">Authorizations assigned to this master administrator profile.</p>
						</div>
					</div>

					<div class="privilege-items">
						<div class="privilege-item">
							<span class="check-badge">✓</span>
							<div class="privilege-body">
								<span class="privilege-name">Full Catalog & Inventory Authority</span>
								<p class="privilege-desc">Unrestricted creation, variant matrix editing, stock adjustments, and product deletion.</p>
							</div>
						</div>

						<div class="privilege-item">
							<span class="check-badge">✓</span>
							<div class="privilege-body">
								<span class="privilege-name">Order Lifecycle & Invoicing</span>
								<p class="privilege-desc">Fulfillment dispatch, status progression (PAID ➔ DELIVERED), invoice generation.</p>
							</div>
						</div>

						<div class="privilege-item">
							<span class="check-badge">✓</span>
							<div class="privilege-body">
								<span class="privilege-name">Client Account Oversight</span>
								<p class="privilege-desc">Inspect registered accounts, order logs, and lifetime revenue contribution.</p>
							</div>
						</div>

						<div class="privilege-item">
							<span class="check-badge">✓</span>
							<div class="privilege-body">
								<span class="privilege-name">Database Integrity & Transactions</span>
								<p class="privilege-desc">Atomic SQLite commits with foreign key cascades and instant schema indexing.</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Right Column: Change Password & Quick Nav -->
			<div class="grid-col">
				<!-- Change Password Card -->
				<div class="panel-card security-panel">
					<div class="panel-title-row">
						<div class="panel-icon-wrap key-wrap">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
								<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
							</svg>
						</div>
						<div>
							<h3 class="panel-heading">Update Admin Password</h3>
							<p class="panel-sub">Enforce credential protection with scrypt cryptographic hashing.</p>
						</div>
					</div>

					{#if form?.passwordUpdated}
						<div class="alert-banner alert-success" role="alert">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
								<polyline points="20 6 9 17 4 12"></polyline>
							</svg>
							<span>Administrator credentials updated successfully.</span>
						</div>
					{/if}

					{#if form?.error}
						<div class="alert-banner alert-danger" role="alert">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<circle cx="12" cy="12" r="10"></circle>
								<line x1="12" y1="8" x2="12" y2="12"></line>
								<line x1="12" y1="16" x2="12.01" y2="16"></line>
							</svg>
							<span>{form.error}</span>
						</div>
					{/if}

					<form
						method="POST"
						action="?/changePassword"
						class="admin-pass-form"
						use:enhance={() => {
							isUpdating = true;
							return async ({ update }) => {
								isUpdating = false;
								currentPassword = '';
								newPassword = '';
								confirmPassword = '';
								await update();
							};
						}}
					>
						<div class="form-field">
							<label for="currentPassword" class="field-label">Current Admin Password</label>
							<input
								type="password"
								id="currentPassword"
								name="currentPassword"
								bind:value={currentPassword}
								required
								placeholder="••••••••••••"
								class="admin-input"
							/>
						</div>

						<div class="form-field">
							<label for="newPassword" class="field-label">New Password (min. 6 characters)</label>
							<input
								type="password"
								id="newPassword"
								name="newPassword"
								bind:value={newPassword}
								required
								minlength="6"
								placeholder="••••••••••••"
								class="admin-input"
							/>
						</div>

						<div class="form-field">
							<label for="confirmPassword" class="field-label">Confirm New Password</label>
							<input
								type="password"
								id="confirmPassword"
								name="confirmPassword"
								bind:value={confirmPassword}
								required
								minlength="6"
								placeholder="••••••••••••"
								class="admin-input"
							/>
						</div>

						<button type="submit" class="btn btn-primary submit-pass-btn" disabled={isUpdating}>
							{#if isUpdating}
								<span>Updating Credentials...</span>
							{:else}
								<span>Save New Admin Password</span>
							{/if}
						</button>
					</form>
				</div>

				<!-- Quick Shortcuts Card -->
				<div class="panel-card">
					<h4 class="shortcuts-title">ADMIN MODULE NAVIGATION</h4>
					<div class="nav-shortcuts-grid">
						<a href="/admin/dashboard" class="nav-shortcut-link">
							<div class="link-meta">
								<span class="link-title">Dashboard</span>
								<span class="link-desc">Executive KPIs & Sales</span>
							</div>
							<span class="link-arrow">➔</span>
						</a>

						<a href="/admin/products" class="nav-shortcut-link">
							<div class="link-meta">
								<span class="link-title">Garments Catalog</span>
								<span class="link-desc">{data.stats.totalProducts} Items</span>
							</div>
							<span class="link-arrow">➔</span>
						</a>

						<a href="/admin/orders" class="nav-shortcut-link">
							<div class="link-meta">
								<span class="link-title">Order Processing</span>
								<span class="link-desc">{data.stats.totalOrders} Transactions</span>
							</div>
							<span class="link-arrow">➔</span>
						</a>

						<a href="/admin/inventory" class="nav-shortcut-link">
							<div class="link-meta">
								<span class="link-title">Inventory Matrix</span>
								<span class="link-desc">{data.stats.totalVariants} SKU Variants</span>
							</div>
							<span class="link-arrow">➔</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.admin-account-page {
		padding: 2.5rem 0 5rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 4.5rem);
		color: var(--text-primary);
	}

	/* Header */
	.page-header {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-bottom: 2rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	@media (min-width: 768px) {
		.page-header {
			flex-direction: row;
			align-items: flex-start;
			justify-content: space-between;
		}
	}

	.admin-badge {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		color: var(--text-secondary);
		text-transform: uppercase;
		margin-bottom: 0.35rem;
	}

	.page-title {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 400;
		color: var(--text-primary);
		margin-bottom: 0.35rem;
		letter-spacing: -0.01em;
	}

	.page-desc {
		font-size: 0.875rem;
		color: var(--text-secondary);
		max-width: 600px;
		line-height: 1.5;
	}

	.header-summary-chips {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.summary-chip {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 0.6rem 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 80px;
		box-shadow: var(--shadow-sm);
	}

	.chip-val {
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--text-primary);
		line-height: 1.2;
	}

	.chip-lbl {
		font-size: 0.625rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
	}

	/* KPI Grid matching Dashboard */
	.kpi-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	@media (min-width: 640px) {
		.kpi-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (min-width: 1024px) {
		.kpi-grid {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	.kpi-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.25rem 1.5rem;
		display: flex;
		align-items: center;
		gap: 1rem;
		box-shadow: var(--shadow-sm);
		transition: border-color var(--duration-fast) ease, box-shadow var(--duration-fast) ease;
	}

	.kpi-card:hover {
		border-color: var(--border-default);
		box-shadow: var(--shadow-md);
	}

	.kpi-icon-wrap {
		width: 2.75rem;
		height: 2.75rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-primary);
		flex-shrink: 0;
	}

	.kpi-content {
		display: flex;
		flex-direction: column;
	}

	.kpi-label {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.kpi-value {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--text-primary);
		line-height: 1.2;
		margin: 0.1rem 0;
	}

	.kpi-sub {
		font-size: 0.6875rem;
		color: var(--text-muted);
	}

	/* Content 2-Column Grid */
	.content-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	@media (min-width: 960px) {
		.content-grid {
			grid-template-columns: 1.15fr 0.85fr;
		}
	}

	.grid-col {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	/* Panel Cards */
	.panel-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.75rem;
		box-shadow: var(--shadow-sm);
	}

	.panel-header {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
		margin-bottom: 1.5rem;
		flex-wrap: wrap;
	}

	.avatar-circle {
		width: 3.5rem;
		height: 3.5rem;
		background: var(--bg-primary);
		border: 2px solid var(--border-subtle);
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-serif);
		font-size: 1.35rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.admin-main-meta {
		display: flex;
		flex-direction: column;
	}

	.admin-title {
		font-family: var(--font-serif);
		font-size: 1.4rem;
		font-weight: 500;
		color: var(--text-primary);
		margin-bottom: 0.125rem;
	}

	.admin-email-text {
		font-size: 0.8125rem;
		color: var(--text-secondary);
	}

	.role-pill {
		margin-left: auto;
		font-size: 0.625rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		background: #fef3c7;
		color: #92400e;
		padding: 0.25rem 0.625rem;
		border-radius: var(--radius-sm);
	}

	.specs-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 540px) {
		.specs-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	.spec-row {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.spec-label {
		font-size: 0.6875rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
	}

	.spec-value {
		font-size: 0.875rem;
		color: var(--text-primary);
		font-weight: 500;
	}

	.spec-value.mono {
		font-family: monospace;
		font-size: 0.75rem;
		color: var(--text-secondary);
	}

	.text-emerald {
		color: #059669;
		font-weight: 600;
	}

	/* Title Rows */
	.panel-title-row {
		display: flex;
		align-items: flex-start;
		gap: 0.875rem;
		margin-bottom: 1.5rem;
	}

	.panel-icon-wrap {
		width: 2.25rem;
		height: 2.25rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-primary);
		flex-shrink: 0;
	}

	.panel-icon-wrap.key-wrap {
		background: #fffbeb;
		border-color: #fde68a;
		color: #d97706;
	}

	.panel-heading {
		font-family: var(--font-serif);
		font-size: 1.15rem;
		font-weight: 500;
		color: var(--text-primary);
		margin-bottom: 0.15rem;
	}

	.panel-sub {
		font-size: 0.8125rem;
		color: var(--text-secondary);
		line-height: 1.4;
	}

	/* Privileges List */
	.privilege-items {
		display: flex;
		flex-direction: column;
		gap: 1.125rem;
	}

	.privilege-item {
		display: flex;
		align-items: flex-start;
		gap: 0.875rem;
	}

	.check-badge {
		width: 1.25rem;
		height: 1.25rem;
		background: #dcfce7;
		color: #15803d;
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.75rem;
		font-weight: 700;
		flex-shrink: 0;
		margin-top: 0.125rem;
	}

	.privilege-name {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--text-primary);
		display: block;
	}

	.privilege-desc {
		font-size: 0.75rem;
		color: var(--text-secondary);
		margin: 0.15rem 0 0;
		line-height: 1.4;
	}

	/* Alerts */
	.alert-banner {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		padding: 0.75rem 1rem;
		border-radius: var(--radius-md);
		margin-bottom: 1.25rem;
		font-size: 0.8125rem;
		font-weight: 500;
	}

	.alert-success {
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
		color: #15803d;
	}

	.alert-danger {
		background: #fef2f2;
		border: 1px solid #fecaca;
		color: #b91c1c;
	}

	/* Password Form */
	.admin-pass-form {
		display: flex;
		flex-direction: column;
		gap: 1.125rem;
	}

	.form-field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.admin-input {
		font-family: inherit;
		font-size: 0.875rem;
		padding: 0.625rem 0.875rem;
		background: #ffffff;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		color: var(--text-primary);
		outline: none;
		transition: all var(--duration-fast) ease;
		width: 100%;
	}

	.admin-input:focus {
		border-color: var(--text-primary);
		box-shadow: 0 0 0 1px var(--text-primary);
	}

	.submit-pass-btn {
		margin-top: 0.5rem;
		width: 100%;
		height: 2.75rem;
		background: var(--text-primary);
		color: #ffffff;
		font-weight: 600;
		font-size: 0.875rem;
	}

	.submit-pass-btn:hover {
		background: #27272a;
	}

	/* Shortcuts */
	.shortcuts-title {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-secondary);
		margin-bottom: 1rem;
	}

	.nav-shortcuts-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	@media (min-width: 500px) {
		.nav-shortcuts-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	.nav-shortcut-link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.875rem 1rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		color: var(--text-primary);
		text-decoration: none;
		transition: all var(--duration-fast) ease;
	}

	.nav-shortcut-link:hover {
		background: #eae9e5;
		border-color: var(--border-default);
	}

	.link-meta {
		display: flex;
		flex-direction: column;
	}

	.link-title {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.link-desc {
		font-size: 0.6875rem;
		color: var(--text-secondary);
	}

	.link-arrow {
		color: var(--text-secondary);
		font-size: 0.75rem;
		transition: transform var(--duration-fast) ease;
	}

	.nav-shortcut-link:hover .link-arrow {
		transform: translateX(3px);
		color: var(--text-primary);
	}
</style>
