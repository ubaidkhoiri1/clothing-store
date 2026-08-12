<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';
	import type { Order, OrderStatus } from '$lib/types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');

	let filteredOrders = $derived(
		(data.orders as Order[]).filter((o) => {
			if (!searchQuery.trim()) return true;
			const q = searchQuery.toLowerCase();
			return (
				o.id.toLowerCase().includes(q) ||
				o.customer.fullName.toLowerCase().includes(q) ||
				o.customer.email.toLowerCase().includes(q) ||
				o.customer.city.toLowerCase().includes(q)
			);
		})
	);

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

	const statusTabs = ['ALL', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
</script>

<svelte:head>
	<title>Admin: Orders Management | ATELIER STUDIO</title>
</svelte:head>

<div class="admin-orders-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<div>
				<span class="header-pre">TRANSACTION FULFILLMENT</span>
				<h1 class="page-title">Orders Management</h1>
				<p class="page-desc">Track, fulfill, and update lifecycle statuses for customer purchases in SQLite.</p>
			</div>
		</header>

		<!-- Controls Bar -->
		<div class="controls-bar">
			<div class="search-box">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
				<input
					type="text"
					placeholder="Search by order ID, customer name, email..."
					bind:value={searchQuery}
					class="search-input"
				/>
			</div>

			<div class="status-tabs">
				{#each statusTabs as tab}
					<a
						href="/admin/orders{tab === 'ALL' ? '' : `?status=${tab}`}"
						class="status-tab"
						class:active={data.currentStatus === tab}
					>
						{tab}
					</a>
				{/each}
			</div>
		</div>

		<!-- Orders Table -->
		<div class="table-container">
			{#if filteredOrders.length === 0}
				<div class="empty-state">
					<p class="empty-title">No orders found in this view</p>
					<p class="empty-desc">There are currently no orders matching the selected status or query.</p>
				</div>
			{:else}
				<table class="orders-table">
					<thead>
						<tr>
							<th>Order ID</th>
							<th>Date</th>
							<th>Customer</th>
							<th>Items Breakdown</th>
							<th>Total Amount</th>
							<th>Fulfillment Status</th>
							<th class="text-right">Quick Transition</th>
							<th class="text-right">Details</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredOrders as order (order.id)}
							{@const totalUnits = order.items.reduce((s, i) => s + i.quantity, 0)}
							<tr>
								<!-- ID -->
								<td>
									<a href="/admin/orders/{order.id}" class="order-id">
										{order.id}
									</a>
								</td>

								<!-- Date -->
								<td>
									<div class="date-cell">
										<span class="date-main">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
										<span class="date-time">{new Date(order.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
									</div>
								</td>

								<!-- Customer -->
								<td>
									<div class="customer-info">
										<span class="cust-name">{order.customer.fullName}</span>
										<span class="cust-sub">{order.customer.email} • {order.customer.city}</span>
									</div>
								</td>

								<!-- Items Summary -->
								<td>
									<div class="items-summary">
										<span class="units-badge">{totalUnits} {totalUnits === 1 ? 'garment' : 'garments'}</span>
										<div class="item-snippets">
											{#each order.items.slice(0, 2) as it}
												<span class="item-snippet">
													{it.productTitle} ({it.size}) ×{it.quantity}
												</span>
											{/each}
											{#if order.items.length > 2}
												<span class="more-items">+{order.items.length - 2} more</span>
											{/if}
										</div>
									</div>
								</td>

								<!-- Total -->
								<td>
									<div class="price-cell">
										<span class="total-price">${order.totalAmount}</span>
										<span class="payment-type">{order.paymentMethod}</span>
									</div>
								</td>

								<!-- Status Pill -->
								<td>
									<span class="status-pill {getStatusClass(order.status)}">
										{order.status}
									</span>
								</td>

								<!-- Quick Status Transition Form -->
								<td class="text-right">
									<form method="POST" action="?/updateStatus" use:enhance class="quick-status-form">
										<input type="hidden" name="orderId" value={order.id} />
										<select
											name="status"
											value={order.status}
											onchange={(e) => e.currentTarget.form?.requestSubmit()}
											class="status-select"
										>
											<option value="PAID">PAID</option>
											<option value="PROCESSING">PROCESSING</option>
											<option value="SHIPPED">SHIPPED</option>
											<option value="DELIVERED">DELIVERED</option>
											<option value="CANCELLED">CANCELLED</option>
										</select>
									</form>
								</td>

								<!-- Action View -->
								<td class="text-right">
									<a href="/admin/orders/{order.id}" class="view-invoice-btn">
										Invoice ↗
									</a>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}
		</div>
	</div>
</div>

<style>
	.admin-orders-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 8rem);
	}

	.page-header {
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.5rem;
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

	.controls-bar {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	@media (min-width: 860px) {
		.controls-bar {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		padding: 0.625rem 1rem;
		width: 100%;
		max-width: 380px;
		color: var(--text-muted);
	}

	.search-input {
		border: none;
		outline: none;
		font-size: 0.875rem;
		width: 100%;
		background: transparent;
		color: var(--text-primary);
	}

	.status-tabs {
		display: flex;
		gap: 0.375rem;
		flex-wrap: wrap;
	}

	.status-tab {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.05em;
		padding: 0.5rem 0.875rem;
		border-radius: var(--radius-full);
		border: 1px solid var(--border-subtle);
		background: var(--bg-surface);
		color: var(--text-secondary);
		text-decoration: none;
		transition: all var(--duration-fast) ease;
	}

	.status-tab:hover {
		border-color: var(--border-default);
		color: var(--text-primary);
	}

	.status-tab.active {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	/* Table */
	.table-container {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow-x: auto;
		box-shadow: var(--shadow-sm);
	}

	.orders-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
		text-align: left;
	}

	.orders-table th {
		padding: 1rem 1.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.orders-table td {
		padding: 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.orders-table tr:last-child td {
		border-bottom: none;
	}

	.orders-table tr:hover td {
		background: #fafaf9;
	}

	.order-id {
		font-family: monospace;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
	}

	.order-id:hover {
		text-decoration: underline;
	}

	.date-cell {
		display: flex;
		flex-direction: column;
	}

	.date-main {
		font-weight: 500;
		color: var(--text-primary);
	}

	.date-time {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.customer-info {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.cust-name {
		font-weight: 600;
		color: var(--text-primary);
	}

	.cust-sub {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.items-summary {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.units-badge {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.item-snippets {
		display: flex;
		flex-direction: column;
		gap: 0.125rem;
	}

	.item-snippet {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.more-items {
		font-size: 0.6875rem;
		color: var(--text-light);
	}

	.price-cell {
		display: flex;
		flex-direction: column;
	}

	.total-price {
		font-weight: 600;
		color: var(--text-primary);
	}

	.payment-type {
		font-size: 0.6875rem;
		color: var(--text-muted);
	}

	.status-pill {
		display: inline-block;
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		padding: 0.15rem 0.5rem;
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

	.quick-status-form {
		display: inline-block;
	}

	.status-select {
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.25rem 0.5rem;
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-default);
		background: #ffffff;
		cursor: pointer;
	}

	.view-invoice-btn {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		padding: 0.35rem 0.75rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
		display: inline-block;
	}

	.view-invoice-btn:hover {
		background: var(--border-subtle);
	}

	.text-right {
		text-align: right;
	}

	.empty-state {
		padding: 4rem 2rem;
		text-align: center;
	}

	.empty-title {
		font-weight: 600;
		font-size: 1.125rem;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.empty-desc {
		font-size: 0.875rem;
		color: var(--text-muted);
	}
</style>
