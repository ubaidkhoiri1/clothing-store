<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let isUpdating = $state(false);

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
	<title>Order #{data.order.id} | ATELIER STUDIO Admin</title>
</svelte:head>

<div class="admin-order-detail-page">
	<div class="container container-md">
		<!-- Back Nav -->
		<div class="back-nav">
			<a href="/admin/orders" class="back-link">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<line x1="19" y1="12" x2="5" y2="12"></line>
					<polyline points="12 19 5 12 12 5"></polyline>
				</svg>
				<span>Back to Orders</span>
			</a>
		</div>

		<!-- Order Header Banner -->
		<header class="order-detail-header">
			<div>
				<div class="header-pre">ORDER TRANSACTION SPECIFICATION</div>
				<h1 class="order-title">#{data.order.id}</h1>
				<p class="order-meta">
					Placed on {new Date(data.order.createdAt).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at {new Date(data.order.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
				</p>
			</div>

			<div class="header-status-box">
				<span class="status-badge {getStatusClass(data.order.status)}">
					{data.order.status}
				</span>
				<button class="btn btn-outline btn-xs print-btn" onclick={() => window.print()}>
					Print Invoice ⎙
				</button>
			</div>
		</header>

		<!-- 2-Column Content Layout -->
		<div class="order-content-grid">
			<!-- Main Column: Purchased Items & Lifecycle Transition -->
			<div class="main-column">
				<!-- Status Transition Form -->
				<div class="detail-card status-manager-card">
					<h2 class="card-heading">Update Order Lifecycle</h2>
					<p class="card-sub">Transition the current fulfillment milestone for this customer order.</p>

					<form
						method="POST"
						action="?/updateStatus"
						class="status-form"
						use:enhance={() => {
							isUpdating = true;
							return async ({ update }) => {
								isUpdating = false;
								await update();
							};
						}}
					>
						<div class="status-options-grid">
							{#each ['PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as st}
								<label class="status-radio-label" class:selected={data.order.status === st}>
									<input
										type="radio"
										name="status"
										value={st}
										checked={data.order.status === st}
										onchange={(e) => e.currentTarget.form?.requestSubmit()}
									/>
									<span class="radio-text">{st}</span>
								</label>
							{/each}
						</div>
					</form>
				</div>

				<!-- Purchased Garments Card -->
				<div class="detail-card">
					<h2 class="card-heading">Purchased Garments ({data.order.items.reduce((s, i) => s + i.quantity, 0)} items)</h2>

					<div class="items-list">
						{#each data.order.items as item}
							<div class="item-row">
								<div class="item-thumb">
									{#if item.image}
										<img src={item.image} alt={item.productTitle} />
									{/if}
								</div>
								<div class="item-info">
									<a href="/products/{item.productSlug}" class="item-name" target="_blank">
										{item.productTitle} ↗
									</a>
									<span class="item-variant-line">
										Color: <strong>{item.color}</strong> • Size: <strong>{item.size}</strong>
									</span>
									<span class="item-qty-line">
										Quantity: {item.quantity} × ${item.unitPrice}
									</span>
								</div>
								<div class="item-subtotal">
									${item.subtotal}
								</div>
							</div>
						{/each}
					</div>

					<!-- Pricing Calculation Breakdown -->
					<div class="calculation-breakdown">
						<div class="calc-row">
							<span class="calc-label">Subtotal</span>
							<span class="calc-val">${data.order.subtotal}</span>
						</div>
						<div class="calc-row">
							<span class="calc-label">Shipping & Handling</span>
							<span class="calc-val">{data.order.shippingFee === 0 ? 'Complimentary ($0)' : `$${data.order.shippingFee}`}</span>
						</div>
						{#if data.order.discountAmount > 0}
							<div class="calc-row">
								<span class="calc-label">Discount Applied</span>
								<span class="calc-val text-success">-${data.order.discountAmount}</span>
							</div>
						{/if}
						<div class="calc-divider"></div>
						<div class="calc-row grand-total-row">
							<span class="grand-label">Total Amount Paid</span>
							<span class="grand-val">${data.order.totalAmount}</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Side Column: Customer, Shipping & Payment Information -->
			<div class="side-column">
				<!-- Customer Card -->
				<div class="detail-card">
					<h3 class="card-heading">Client Details</h3>
					<div class="info-block">
						<span class="info-label">Customer Name</span>
						<span class="info-value">{data.order.customer.fullName}</span>
					</div>
					<div class="info-block">
						<span class="info-label">Email Address</span>
						<a href="mailto:{data.order.customer.email}" class="info-link">{data.order.customer.email}</a>
					</div>
					{#if data.order.customer.phone}
						<div class="info-block">
							<span class="info-label">Phone</span>
							<span class="info-value">{data.order.customer.phone}</span>
						</div>
					{/if}
				</div>

				<!-- Shipping Destination Card -->
				<div class="detail-card">
					<h3 class="card-heading">Shipping Destination</h3>
					<div class="address-box">
						<p class="address-line recipient">{data.order.customer.fullName}</p>
						<p class="address-line">{data.order.customer.address}</p>
						<p class="address-line">{data.order.customer.city}, {data.order.customer.postalCode}</p>
						<p class="address-line">{data.order.customer.country}</p>
					</div>

					{#if data.order.customer.notes}
						<div class="notes-box">
							<span class="notes-label">Delivery Instructions:</span>
							<p class="notes-text">"{data.order.customer.notes}"</p>
						</div>
					{/if}
				</div>

				<!-- Payment & Delivery Estimate -->
				<div class="detail-card">
					<h3 class="card-heading">Payment & Fulfillment</h3>
					<div class="info-block">
						<span class="info-label">Payment Method</span>
						<span class="info-value">{data.order.paymentMethod}</span>
					</div>
					<div class="info-block">
						<span class="info-label">Estimated Delivery</span>
						<span class="info-value">{data.order.estimatedDelivery}</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.admin-order-detail-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 8rem);
	}

	.container-md {
		max-width: 1040px;
	}

	.back-nav {
		margin-bottom: 1.5rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		transition: color var(--duration-fast) ease;
	}

	.back-link:hover {
		color: var(--text-primary);
	}

	.order-detail-header {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
	}

	@media (min-width: 768px) {
		.order-detail-header {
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
		margin-bottom: 0.375rem;
	}

	.order-title {
		font-family: monospace;
		font-size: 2rem;
		font-weight: 600;
		color: var(--text-primary);
		letter-spacing: -0.02em;
		margin-bottom: 0.25rem;
	}

	.order-meta {
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.header-status-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.status-badge {
		font-size: 0.8125rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		padding: 0.375rem 0.875rem;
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

	/* 2-Column Grid */
	.order-content-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
	}

	@media (min-width: 860px) {
		.order-content-grid {
			grid-template-columns: 1.8fr 1fr;
		}
	}

	.detail-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.75rem;
		box-shadow: var(--shadow-sm);
		margin-bottom: 2rem;
	}

	.detail-card:last-child {
		margin-bottom: 0;
	}

	.card-heading {
		font-size: 1.125rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 0.25rem;
	}

	.card-sub {
		font-size: 0.8125rem;
		color: var(--text-muted);
		margin-bottom: 1.25rem;
	}

	/* Status radio grid */
	.status-options-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
		gap: 0.5rem;
		margin-top: 1rem;
	}

	.status-radio-label {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.625rem 0.5rem;
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		background: var(--bg-subtle);
		cursor: pointer;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-secondary);
		transition: all var(--duration-fast) ease;
	}

	.status-radio-label input {
		display: none;
	}

	.status-radio-label:hover {
		border-color: var(--border-default);
		color: var(--text-primary);
	}

	.status-radio-label.selected {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	/* Items List */
	.items-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin: 1.5rem 0;
	}

	.item-row {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		padding: 1rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-md);
	}

	.item-thumb {
		width: 4rem;
		height: 5.25rem;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: #ffffff;
		flex-shrink: 0;
	}

	.item-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.item-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.item-name {
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		font-size: 0.9375rem;
	}

	.item-name:hover {
		text-decoration: underline;
	}

	.item-variant-line {
		font-size: 0.8125rem;
		color: var(--text-secondary);
	}

	.item-qty-line {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.item-subtotal {
		font-weight: 700;
		font-size: 1.0625rem;
		color: var(--text-primary);
	}

	/* Calculation Breakdown */
	.calculation-breakdown {
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.calc-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.calc-val {
		font-weight: 600;
		color: var(--text-primary);
	}

	.calc-divider {
		height: 1px;
		background: var(--border-subtle);
		margin: 0.25rem 0;
	}

	.grand-total-row {
		font-size: 1.125rem;
		color: var(--text-primary);
	}

	.grand-label {
		font-weight: 600;
	}

	.grand-val {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 600;
	}

	.text-success {
		color: #047857 !important;
	}

	/* Side Column Details */
	.info-block {
		margin-bottom: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.info-block:last-child {
		margin-bottom: 0;
	}

	.info-label {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.info-value {
		font-size: 0.875rem;
		color: var(--text-primary);
		font-weight: 500;
	}

	.info-link {
		font-size: 0.875rem;
		color: var(--text-primary);
		text-decoration: underline;
		font-weight: 500;
	}

	.address-box {
		background: var(--bg-subtle);
		padding: 1rem;
		border-radius: var(--radius-md);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		margin-top: 0.5rem;
	}

	.address-line {
		font-size: 0.875rem;
		color: var(--text-secondary);
		line-height: 1.4;
	}

	.address-line.recipient {
		font-weight: 600;
		color: var(--text-primary);
	}

	.notes-box {
		margin-top: 1rem;
		padding: 0.75rem;
		background: #fffbeb;
		border: 1px solid #fef3c7;
		border-radius: var(--radius-md);
	}

	.notes-label {
		font-size: 0.6875rem;
		font-weight: 700;
		color: #b45309;
		display: block;
		margin-bottom: 0.25rem;
	}

	.notes-text {
		font-size: 0.8125rem;
		color: #92400e;
		font-style: italic;
	}
</style>
