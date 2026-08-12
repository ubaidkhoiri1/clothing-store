<script lang="ts">
	import type { PageData } from './$types';
	import type { Order } from '$lib/types';

	let { data }: { data: PageData } = $props();

	function getStatusColor(status: string): string {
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
	<title>Admin Dashboard | ATELIER STUDIO</title>
</svelte:head>

<div class="admin-dashboard-page">
	<div class="container">
		<!-- Header -->
		<header class="dashboard-header">
			<div>
				<span class="header-pre">OVERVIEW & PERFORMANCE</span>
				<h1 class="page-title">Executive Dashboard</h1>
				<p class="page-desc">Real-time catalog metrics, sales volume, and inventory health in SQLite.</p>
			</div>

			<div class="header-actions">
				<a href="/admin/products/new" class="btn btn-primary btn-sm">
					+ Add Garment
				</a>
				<a href="/admin/orders" class="btn btn-outline btn-sm">
					Manage Orders
				</a>
			</div>
		</header>

		<!-- KPI Metric Cards Grid -->
		<section class="kpi-grid">
			<!-- Metric 1: Revenue -->
			<div class="kpi-card">
				<div class="kpi-meta">
					<span class="kpi-title">Gross Revenue</span>
					<span class="kpi-tag success">Lifetime</span>
				</div>
				<div class="kpi-value">${data.orderStats.totalRevenue.toLocaleString()}</div>
				<div class="kpi-footer">
					<span>From {data.orderStats.totalOrders} total orders</span>
				</div>
			</div>

			<!-- Metric 2: Orders -->
			<div class="kpi-card">
				<div class="kpi-meta">
					<span class="kpi-title">Customer Orders</span>
					<span class="kpi-tag primary">{data.orderStats.paidOrders + data.orderStats.processingOrders} Active</span>
				</div>
				<div class="kpi-value">{data.orderStats.totalOrders}</div>
				<div class="kpi-footer">
					<span>{data.orderStats.deliveredOrders} delivered & completed</span>
				</div>
			</div>

			<!-- Metric 3: Active Catalog -->
			<div class="kpi-card">
				<div class="kpi-meta">
					<span class="kpi-title">Garment Catalog</span>
					<span class="kpi-tag neutral">Live</span>
				</div>
				<div class="kpi-value">{data.inventoryStats.totalProducts}</div>
				<div class="kpi-footer">
					<span>Across {data.inventoryStats.totalVariants} distinct SKU variants</span>
				</div>
			</div>

			<!-- Metric 4: Total Inventory Units -->
			<div class="kpi-card">
				<div class="kpi-meta">
					<span class="kpi-title">Total Warehouse Stock</span>
					{#if data.inventoryStats.lowStockVariants > 0}
						<span class="kpi-tag warning">{data.inventoryStats.lowStockVariants} Low Stock</span>
					{:else}
						<span class="kpi-tag success">Healthy</span>
					{/if}
				</div>
				<div class="kpi-value">{data.inventoryStats.totalStockUnits} <span class="kpi-unit">units</span></div>
				<div class="kpi-footer">
					<span class:text-danger={data.inventoryStats.outOfStockVariants > 0}>
						{data.inventoryStats.outOfStockVariants} out of stock variants
					</span>
				</div>
			</div>
		</section>

		<!-- Main 2-Column Section -->
		<div class="dashboard-columns">
			<!-- Column 1: Recent Orders -->
			<div class="dashboard-col main-col">
				<div class="panel-card">
					<div class="panel-header">
						<div>
							<h2 class="panel-title">Recent Customer Orders</h2>
							<p class="panel-subtitle">Latest transactions placed through storefront checkout</p>
						</div>
						<a href="/admin/orders" class="panel-link">View All Orders →</a>
					</div>

					{#if data.recentOrders.length === 0}
						<div class="empty-panel">
							<p class="empty-text">No orders recorded yet.</p>
							<a href="/products" class="btn btn-outline btn-xs" target="_blank">Browse Storefront</a>
						</div>
					{:else}
						<div class="table-wrapper">
							<table class="dashboard-table">
								<thead>
									<tr>
										<th>Order ID</th>
										<th>Customer</th>
										<th>Items</th>
										<th>Total</th>
										<th>Status</th>
										<th class="text-right">Action</th>
									</tr>
								</thead>
								<tbody>
									{#each (data.recentOrders as Order[]) as order}
										<tr>
											<td>
												<a href="/admin/orders/{order.id}" class="order-id-link">
													{order.id}
												</a>
											</td>
											<td>
												<div class="customer-cell">
													<span class="customer-name">{order.customer.fullName}</span>
													<span class="customer-email">{order.customer.email}</span>
												</div>
											</td>
											<td>
												<span class="items-count">{order.items.reduce((s, i) => s + i.quantity, 0)} pcs</span>
											</td>
											<td>
												<span class="order-total">${order.totalAmount}</span>
											</td>
											<td>
												<span class="status-pill {getStatusColor(order.status)}">
													{order.status}
												</span>
											</td>
											<td class="text-right">
												<a href="/admin/orders/{order.id}" class="action-btn-sm">
													Manage
												</a>
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					{/if}
				</div>
			</div>

			<!-- Column 2: Low Stock Alerts & Quick Actions -->
			<div class="dashboard-col side-col">
				<!-- Low Stock Alert Panel -->
				<div class="panel-card">
					<div class="panel-header">
						<div>
							<h2 class="panel-title">Low Stock Alerts</h2>
							<p class="panel-subtitle">SKUs needing inventory replenishment</p>
						</div>
						<a href="/admin/inventory" class="panel-link">Inventory →</a>
					</div>

					{#if data.inventoryStats.lowStockItems.length === 0}
						<div class="all-stocked-box">
							<span class="check-icon">✓</span>
							<p class="stocked-text">All garment variants have healthy stock levels.</p>
						</div>
					{:else}
						<div class="low-stock-list">
							{#each data.inventoryStats.lowStockItems as item}
								<div class="low-stock-item">
									<div class="item-info">
										<span class="item-title">{item.productTitle}</span>
										<span class="item-details">{item.color} • Size {item.size} • SKU: {item.sku}</span>
									</div>
									<div class="stock-indicator" class:out-of-stock={item.stock === 0}>
										{item.stock === 0 ? 'Out of Stock' : `${item.stock} left`}
									</div>
								</div>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Quick Shortcuts -->
				<div class="panel-card shortcuts-panel">
					<h3 class="panel-title">Quick Operations</h3>
					<div class="shortcuts-list">
						<a href="/admin/products/new" class="shortcut-item">
							<span class="shortcut-icon">＋</span>
							<div>
								<span class="shortcut-title">Publish New Garment</span>
								<span class="shortcut-desc">Add product, textile details, and variants</span>
							</div>
						</a>
						<a href="/admin/inventory" class="shortcut-item">
							<span class="shortcut-icon">⚡</span>
							<div>
								<span class="shortcut-title">Bulk Stock Adjustments</span>
								<span class="shortcut-desc">Update variant inventory quantities instantly</span>
							</div>
						</a>
						<a href="/admin/customers" class="shortcut-item">
							<span class="shortcut-icon">👥</span>
							<div>
								<span class="shortcut-title">Registered Customers</span>
								<span class="shortcut-desc">View customer accounts and lifetime spending</span>
							</div>
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.admin-dashboard-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 8rem);
	}

	.dashboard-header {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2.5rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
	}

	@media (min-width: 768px) {
		.dashboard-header {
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

	.page-title {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 400;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.page-desc {
		font-size: 0.9375rem;
		color: var(--text-secondary);
	}

	.header-actions {
		display: flex;
		gap: 0.75rem;
	}

	/* KPI Grid */
	.kpi-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
		margin-bottom: 2.5rem;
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
		padding: 1.5rem;
		box-shadow: var(--shadow-sm);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.kpi-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.kpi-title {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.kpi-tag {
		font-size: 0.6875rem;
		font-weight: 700;
		padding: 0.125rem 0.5rem;
		border-radius: var(--radius-full);
	}

	.kpi-tag.success {
		background: #ecfdf5;
		color: #047857;
	}

	.kpi-tag.primary {
		background: #eff6ff;
		color: #1e40af;
	}

	.kpi-tag.neutral {
		background: var(--bg-subtle);
		color: var(--text-secondary);
	}

	.kpi-tag.warning {
		background: #fef3c7;
		color: #b45309;
	}

	.kpi-value {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 500;
		color: var(--text-primary);
		line-height: 1.1;
		margin: 0.25rem 0;
	}

	.kpi-unit {
		font-size: 1.125rem;
		font-family: var(--font-sans);
		color: var(--text-muted);
	}

	.kpi-footer {
		font-size: 0.75rem;
		color: var(--text-muted);
		border-top: 1px solid var(--border-subtle);
		padding-top: 0.5rem;
		margin-top: auto;
	}

	.text-danger {
		color: #dc2626 !important;
	}

	/* Columns */
	.dashboard-columns {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
	}

	@media (min-width: 1024px) {
		.dashboard-columns {
			grid-template-columns: 2fr 1.2fr;
		}
	}

	.panel-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.75rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 2rem;
	}

	.panel-card:last-child {
		margin-bottom: 0;
	}

	.panel-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 1.25rem;
		gap: 1rem;
	}

	.panel-title {
		font-size: 1.125rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 0.25rem;
	}

	.panel-subtitle {
		font-size: 0.8125rem;
		color: var(--text-muted);
	}

	.panel-link {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		white-space: nowrap;
	}

	.panel-link:hover {
		text-decoration: underline;
	}

	/* Tables */
	.table-wrapper {
		overflow-x: auto;
	}

	.dashboard-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.8125rem;
	}

	.dashboard-table th {
		font-size: 0.6875rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		padding: 0.625rem 0.75rem;
		border-bottom: 1px solid var(--border-subtle);
		text-align: left;
		background: var(--bg-subtle);
	}

	.dashboard-table td {
		padding: 0.875rem 0.75rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.dashboard-table tr:last-child td {
		border-bottom: none;
	}

	.order-id-link {
		font-family: monospace;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
	}

	.order-id-link:hover {
		text-decoration: underline;
	}

	.customer-cell {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.customer-name {
		font-weight: 600;
		color: var(--text-primary);
	}

	.customer-email {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.items-count {
		color: var(--text-secondary);
	}

	.order-total {
		font-weight: 600;
		color: var(--text-primary);
	}

	.status-pill {
		display: inline-block;
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		padding: 0.125rem 0.5rem;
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

	.action-btn-sm {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		padding: 0.25rem 0.5rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
	}

	.action-btn-sm:hover {
		background: var(--border-subtle);
	}

	.text-right {
		text-align: right;
	}

	/* Low stock list */
	.low-stock-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.low-stock-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-md);
		gap: 0.5rem;
	}

	.item-info {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.item-title {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.item-details {
		font-size: 0.6875rem;
		color: var(--text-muted);
		font-family: monospace;
	}

	.stock-indicator {
		font-size: 0.6875rem;
		font-weight: 700;
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-full);
		background: #fef3c7;
		color: #b45309;
		white-space: nowrap;
	}

	.stock-indicator.out-of-stock {
		background: #fef2f2;
		color: #b91c1c;
	}

	.all-stocked-box {
		text-align: center;
		padding: 2rem 1rem;
		color: #047857;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
	}

	.check-icon {
		font-size: 1.5rem;
		background: #ecfdf5;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-full);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.stocked-text {
		font-size: 0.8125rem;
		color: var(--text-secondary);
	}

	/* Shortcuts */
	.shortcuts-panel {
		background: #ffffff;
	}

	.shortcuts-list {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-top: 1rem;
	}

	.shortcut-item {
		display: flex;
		align-items: center;
		gap: 0.875rem;
		padding: 0.875rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-md);
		text-decoration: none;
		border: 1px solid var(--border-subtle);
		transition: all var(--duration-fast) ease;
	}

	.shortcut-item:hover {
		background: #ffffff;
		border-color: var(--border-default);
		transform: translateX(2px);
		box-shadow: var(--shadow-sm);
	}

	.shortcut-icon {
		font-size: 1.125rem;
		color: var(--text-primary);
		width: 2rem;
		height: 2rem;
		background: #ffffff;
		border-radius: var(--radius-sm);
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--border-subtle);
		flex-shrink: 0;
	}

	.shortcut-title {
		display: block;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.shortcut-desc {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.empty-panel {
		text-align: center;
		padding: 3rem 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.empty-text {
		font-size: 0.875rem;
		color: var(--text-muted);
	}
</style>
