<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let isUpdatingPassword = $state(false);
	let currentPassword = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');

	function getStatusClass(status: string): string {
		switch (status) {
			case 'PAID':
				return 'status-paid';
			case 'PROCESSING':
				return 'status-processing';
			case 'SHIPPED':
				return 'status-shipped';
			case 'DELIVERED':
			case 'COMPLETED':
				return 'status-delivered';
			case 'CANCELLED':
				return 'status-cancelled';
			default:
				return 'status-default';
		}
	}
</script>

<svelte:head>
	<title>My Client Account | ATELIER STUDIO</title>
</svelte:head>

<div class="account-page">
	<div class="container container-md">
		<!-- Header -->
		<header class="account-header">
			<div class="header-left">
				<span class="header-pre">CLIENT ATELIER PORTAL</span>
				<h1 class="account-name">Bonjour, {data.user.fullName}</h1>
				<p class="account-email">{data.user.email} • Client Member since {new Date(data.user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
			</div>

			<div class="header-right">
				{#if data.user.role === 'admin'}
					<a href="/admin/dashboard" class="btn btn-outline btn-sm">
						Admin Console ↗
					</a>
				{/if}
				<a href="/logout" data-sveltekit-reload class="btn btn-outline btn-sm logout-btn">
					Sign Out
				</a>
			</div>
		</header>

		<!-- Metric Highlights -->
		<section class="metrics-grid">
			<div class="metric-card">
				<span class="metric-lbl">Total Purchases</span>
				<span class="metric-val">{data.orders.length}</span>
				<span class="metric-sub">{data.orders.length === 1 ? 'order placed' : 'orders placed'}</span>
			</div>

			<div class="metric-card">
				<span class="metric-lbl">Wardrobe Investment</span>
				<span class="metric-val">${data.totalSpent}</span>
				<span class="metric-sub">lifetime total</span>
			</div>

			<div class="metric-card">
				<span class="metric-lbl">In-Transit Fulfillment</span>
				<span class="metric-val">{data.activeOrdersCount}</span>
				<span class="metric-sub">{data.activeOrdersCount === 0 ? 'all orders completed' : 'active delivery'}</span>
			</div>
		</section>

		<!-- Main Layout: Orders & Profile Info -->
		<div class="account-sections">
			<!-- Orders Section -->
			<section class="orders-section">
				<div class="section-title-row">
					<div>
						<h2 class="section-title">Order History & Deliveries</h2>
						<p class="section-desc">Track real-time garment production, shipments, and access tax receipts.</p>
					</div>
					{#if data.orders.length > 0}
						<a href="/products" class="btn btn-primary btn-xs">
							Shop New Arrivals
						</a>
					{/if}
				</div>

				{#if data.orders.length === 0}
					<div class="empty-orders-card">
						<div class="empty-icon">🛍</div>
						<h3 class="empty-title">Your Wardrobe is Empty</h3>
						<p class="empty-desc">You haven't placed any bespoke garment orders yet. Explore our latest seasonal releases.</p>
						<a href="/products" class="btn btn-primary">
							Discover the Collection
						</a>
					</div>
				{:else}
					<div class="orders-list">
						{#each data.orders as order (order.id)}
							<div class="order-card">
								<!-- Order Card Header -->
								<div class="order-card-header">
									<div class="order-meta-group">
										<span class="order-id">Order #{order.id}</span>
										<span class="order-date">
											Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
										</span>
									</div>

									<div class="order-status-group">
										<span class="status-pill {getStatusClass(order.status)}">
											{order.status}
										</span>
										<a href="/orders/{order.id}" class="view-receipt-link">
											View Receipt ↗
										</a>
									</div>
								</div>

								<!-- Order Items Preview -->
								<div class="order-items-preview">
									{#each order.items as item}
										<div class="order-item-row">
											<div class="item-thumb">
												{#if item.image}
													<img src={item.image} alt={item.productTitle} />
												{/if}
											</div>
											<div class="item-details">
												<a href="/products/{item.productSlug}" class="item-title">
													{item.productTitle}
												</a>
												<span class="item-specs">
													{item.color} • Size {item.size} • Qty: {item.quantity}
												</span>
											</div>
											<div class="item-price">
												${item.subtotal}
											</div>
										</div>
									{/each}
								</div>

								<!-- Order Card Footer -->
								<div class="order-card-footer">
									<div class="shipping-info">
										<span class="footer-lbl">Estimated Delivery:</span>
										<span class="footer-val">{order.estimatedDelivery}</span>
									</div>

									<div class="order-total-block">
										<span class="total-lbl">Total Paid:</span>
										<span class="total-val">${order.totalAmount}</span>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</section>

			<!-- Profile & Security Sidebar -->
			<aside class="profile-sidebar">
				<div class="profile-card">
					<h3 class="profile-heading">Profile Specification</h3>
					
					<div class="profile-field">
						<span class="field-lbl">Full Name</span>
						<span class="field-val">{data.user.fullName}</span>
					</div>

					<div class="profile-field">
						<span class="field-lbl">Registered Email</span>
						<span class="field-val">{data.user.email}</span>
					</div>

					<div class="profile-field">
						<span class="field-lbl">Membership Level</span>
						<span class="field-val role-tag">
							{data.user.role === 'admin' ? 'STORE ADMINISTRATOR' : 'CLIENT PATRON'}
						</span>
					</div>

					<div class="profile-field">
						<span class="field-lbl">Account ID</span>
						<span class="field-val mono">{data.user.id}</span>
					</div>
				</div>

				<!-- Security & Change Password Card -->
				<div class="profile-card security-card">
					<h3 class="profile-heading">Security & Password</h3>
					
					{#if form?.passwordUpdated}
						<div class="success-banner-sm" role="alert">
							<span>✓ Password updated successfully.</span>
						</div>
					{/if}

					{#if form?.error}
						<div class="error-banner-sm" role="alert">
							<span>✕ {form.error}</span>
						</div>
					{/if}

					<form
						method="POST"
						action="?/changePassword"
						class="change-pass-form"
						use:enhance={() => {
							isUpdatingPassword = true;
							return async ({ update }) => {
								isUpdatingPassword = false;
								currentPassword = '';
								newPassword = '';
								confirmPassword = '';
								await update();
							};
						}}
					>
						<div class="form-group-sm">
							<label for="currentPassword" class="form-label-sm">Current Password</label>
							<input
								type="password"
								id="currentPassword"
								name="currentPassword"
								bind:value={currentPassword}
								required
								placeholder="••••••••••••"
								class="form-input-sm"
							/>
						</div>

						<div class="form-group-sm">
							<label for="newPassword" class="form-label-sm">New Password</label>
							<input
								type="password"
								id="newPassword"
								name="newPassword"
								bind:value={newPassword}
								required
								minlength="6"
								placeholder="••••••••••••"
								class="form-input-sm"
							/>
						</div>

						<div class="form-group-sm">
							<label for="confirmPassword" class="form-label-sm">Confirm Password</label>
							<input
								type="password"
								id="confirmPassword"
								name="confirmPassword"
								bind:value={confirmPassword}
								required
								minlength="6"
								placeholder="••••••••••••"
								class="form-input-sm"
							/>
						</div>

						<button type="submit" class="btn btn-primary btn-sm update-pass-btn" disabled={isUpdatingPassword}>
							{#if isUpdatingPassword}
								<span>Updating...</span>
							{:else}
								<span>Change Password</span>
							{/if}
						</button>
					</form>
				</div>

				<div class="assistance-card">
					<h4 class="assist-heading">Concierge Assistance</h4>
					<p class="assist-desc">Need assistance with size tailoring, fabric care, or return inquiries?</p>
					<a href="mailto:support@atelier.studio" class="btn btn-outline btn-sm assist-btn">
						Contact Client Advisor
					</a>
				</div>
			</aside>
		</div>
	</div>
</div>

<style>
	.account-page {
		padding: 3rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 4.5rem);
	}

	.container-md {
		max-width: 1040px;
	}

	.account-header {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2.5rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 2rem;
	}

	@media (min-width: 768px) {
		.account-header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}
	}

	.header-pre {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		color: var(--text-muted);
		display: block;
		margin-bottom: 0.375rem;
	}

	.account-name {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 400;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.account-email {
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.header-right {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.logout-btn:hover {
		color: #dc2626;
		border-color: #fca5a5;
		background: #fef2f2;
	}

	/* Metrics */
	.metrics-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		margin-bottom: 3rem;
	}

	@media (min-width: 640px) {
		.metrics-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	.metric-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
		display: flex;
		flex-direction: column;
	}

	.metric-lbl {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-bottom: 0.5rem;
	}

	.metric-val {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 500;
		color: var(--text-primary);
		line-height: 1.1;
		margin-bottom: 0.25rem;
	}

	.metric-sub {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	/* Main Section Layout */
	.account-sections {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.5rem;
	}

	@media (min-width: 860px) {
		.account-sections {
			grid-template-columns: 2fr 1fr;
		}
	}

	.section-title-row {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.section-title {
		font-family: var(--font-serif);
		font-size: 1.375rem;
		font-weight: 500;
		color: var(--text-primary);
		margin-bottom: 0.25rem;
	}

	.section-desc {
		font-size: 0.8125rem;
		color: var(--text-muted);
	}

	/* Orders List */
	.orders-list {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.order-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow: hidden;
		box-shadow: var(--shadow-sm);
		transition: border-color var(--duration-fast) ease;
	}

	.order-card:hover {
		border-color: var(--border-default);
	}

	.order-card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.25rem 1.5rem;
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.order-meta-group {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.order-id {
		font-family: monospace;
		font-weight: 700;
		font-size: 0.9375rem;
		color: var(--text-primary);
	}

	.order-date {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.order-status-group {
		display: flex;
		align-items: center;
		gap: 0.875rem;
	}

	.status-pill {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		padding: 0.15rem 0.625rem;
		border-radius: var(--radius-full);
	}

	.status-paid {
		background: #ecfdf5;
		color: #047857;
	}

	.status-processing {
		background: #fef3c7;
		color: #92400e;
	}

	.status-shipped {
		background: #eff6ff;
		color: #1e40af;
	}

	.status-delivered {
		background: #f0fdf4;
		color: #166534;
	}

	.status-cancelled {
		background: #fef2f2;
		color: #b91c1c;
	}

	.status-default {
		background: var(--bg-subtle);
		color: var(--text-muted);
	}

	.view-receipt-link {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
	}

	.view-receipt-link:hover {
		text-decoration: underline;
	}

	/* Order Items */
	.order-items-preview {
		padding: 1.25rem 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.order-item-row {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.item-thumb {
		width: 3.25rem;
		height: 4.25rem;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--bg-subtle);
		flex-shrink: 0;
	}

	.item-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.item-details {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.item-title {
		font-weight: 600;
		font-size: 0.875rem;
		color: var(--text-primary);
		text-decoration: none;
	}

	.item-title:hover {
		text-decoration: underline;
	}

	.item-specs {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.item-price {
		font-weight: 600;
		font-size: 0.9375rem;
		color: var(--text-primary);
	}

	.order-card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 1.5rem;
		border-top: 1px solid var(--border-subtle);
		background: #ffffff;
	}

	.shipping-info {
		display: flex;
		align-items: center;
		gap: 0.375rem;
		font-size: 0.8125rem;
	}

	.footer-lbl {
		color: var(--text-muted);
	}

	.footer-val {
		font-weight: 500;
		color: var(--text-primary);
	}

	.order-total-block {
		display: flex;
		align-items: baseline;
		gap: 0.375rem;
	}

	.total-lbl {
		font-size: 0.8125rem;
		color: var(--text-muted);
	}

	.total-val {
		font-weight: 700;
		font-size: 1.125rem;
		color: var(--text-primary);
	}

	/* Empty State */
	.empty-orders-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 3.5rem 2rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.empty-icon {
		font-size: 2.5rem;
		margin-bottom: 0.5rem;
	}

	.empty-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 400;
		color: var(--text-primary);
	}

	.empty-desc {
		font-size: 0.875rem;
		color: var(--text-secondary);
		max-width: 420px;
		line-height: 1.5;
		margin-bottom: 1rem;
	}

	/* Profile Sidebar */
	.profile-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.profile-card,
	.assistance-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
	}

	.profile-heading,
	.assist-heading {
		font-size: 1rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 1.25rem;
	}

	.profile-field {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		margin-bottom: 1rem;
	}

	.profile-field:last-child {
		margin-bottom: 0;
	}

	.field-lbl {
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.field-val {
		font-size: 0.875rem;
		color: var(--text-primary);
		font-weight: 500;
	}

	.field-val.mono {
		font-family: monospace;
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.role-tag {
		font-size: 0.75rem;
		font-weight: 700;
		color: #047857;
	}

	.assist-desc {
		font-size: 0.8125rem;
		color: var(--text-secondary);
		line-height: 1.4;
		margin-bottom: 1rem;
	}

	.assist-btn {
		width: 100%;
	}

	/* Security Card & Password Form */
	.success-banner-sm {
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
		color: #15803d;
		padding: 0.5rem 0.75rem;
		border-radius: var(--radius-sm);
		font-size: 0.75rem;
		font-weight: 600;
		margin-bottom: 1rem;
	}

	.error-banner-sm {
		background: #fef2f2;
		border: 1px solid #fecaca;
		color: #b91c1c;
		padding: 0.5rem 0.75rem;
		border-radius: var(--radius-sm);
		font-size: 0.75rem;
		font-weight: 600;
		margin-bottom: 1rem;
	}

	.change-pass-form {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
	}

	.form-group-sm {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.form-label-sm {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.form-input-sm {
		font-family: inherit;
		font-size: 0.8125rem;
		padding: 0.45rem 0.625rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		outline: none;
		transition: border-color var(--duration-fast) ease;
		width: 100%;
	}

	.form-input-sm:focus {
		border-color: var(--text-primary);
	}

	.update-pass-btn {
		margin-top: 0.25rem;
		width: 100%;
		font-size: 0.8125rem;
	}
</style>
