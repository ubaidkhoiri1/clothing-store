<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Order Confirmation #{data.order.id} — ATELIER STUDIO</title>
	<meta name="description" content="Thank you for your order. View receipt and delivery details." />
</svelte:head>

<div class="order-page">
	<div class="container">
		<div class="order-receipt-card">
			<!-- Top Success Header -->
			<div class="receipt-header">
				<div class="success-icon-wrap">
					<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
				</div>
				<span class="status-pill">{data.order.status}</span>
				<h1 class="receipt-title">Thank You For Your Order</h1>
				<p class="receipt-sub">
					A confirmation receipt and courier tracking details have been dispatched to <strong>{data.order.customer.email}</strong>.
				</p>
			</div>

			<!-- Order Metadata Bar -->
			<div class="meta-bar">
				<div class="meta-item">
					<span class="meta-label">Order Number</span>
					<span class="meta-val font-mono">{data.order.id}</span>
				</div>
				<div class="meta-item">
					<span class="meta-label">Date Placed</span>
					<span class="meta-val">
						{new Date(data.order.createdAt).toLocaleDateString('en-US', {
							month: 'short',
							day: 'numeric',
							year: 'numeric'
						})}
					</span>
				</div>
				<div class="meta-item">
					<span class="meta-label">Estimated Delivery</span>
					<span class="meta-val">{data.order.estimatedDelivery}</span>
				</div>
				<div class="meta-item">
					<span class="meta-label">Payment Method</span>
					<span class="meta-val">{data.order.paymentMethod}</span>
				</div>
			</div>

			<!-- Grid: Items Snapshot & Shipping Details -->
			<div class="receipt-body-grid">
				<!-- Left: Items Ordered -->
				<div class="items-snapshot-col">
					<h2 class="col-heading">Garments Ordered ({data.order.items.reduce((s, i) => s + i.quantity, 0)})</h2>

					<div class="ordered-items-list">
						{#each data.order.items as item (item.productId + item.variantId)}
							<div class="ordered-item-row">
								<a href="/products/{item.productSlug}" class="item-pic">
									<img src={item.image} alt={item.productTitle} />
								</a>
								<div class="item-text">
									<h3 class="item-name">
										<a href="/products/{item.productSlug}">{item.productTitle}</a>
									</h3>
									<p class="item-specs">
										<span>Color: {item.color}</span>
										<span>•</span>
										<span>Size: <strong>{item.size}</strong></span>
										<span>•</span>
										<span>Qty: <strong>{item.quantity}</strong></span>
									</p>
									<span class="item-price">${item.unitPrice} each</span>
								</div>
								<div class="item-line-total">
									<span>${item.subtotal.toFixed(2)}</span>
								</div>
							</div>
						{/each}
					</div>

					<!-- Pricing Calculation -->
					<div class="totals-breakdown">
						<div class="tot-row">
							<span>Subtotal</span>
							<span>${data.order.subtotal.toFixed(2)}</span>
						</div>
						<div class="tot-row">
							<span>Shipping & Handling</span>
							<span>
								{#if data.order.shippingFee === 0}
									<span class="free-text">COMPLIMENTARY (FREE)</span>
								{:else}
									${data.order.shippingFee.toFixed(2)}
								{/if}
							</span>
						</div>
						<div class="tot-row total-amount">
							<span>Total Paid</span>
							<span class="paid-val">${data.order.totalAmount.toFixed(2)}</span>
						</div>
					</div>
				</div>

				<!-- Right: Customer & Shipping Address -->
				<div class="shipping-info-col">
					<div class="info-card">
						<h3 class="card-title">Recipient & Delivery Address</h3>
						<div class="address-details">
							<p class="recipient-name">{data.order.customer.fullName}</p>
							<p class="address-line">{data.order.customer.address}</p>
							<p class="address-line">{data.order.customer.city}, {data.order.customer.postalCode}</p>
							<p class="address-line">{data.order.customer.country}</p>
							{#if data.order.customer.phone}
								<p class="phone-line">Phone: {data.order.customer.phone}</p>
							{/if}
							{#if data.order.customer.notes}
								<div class="delivery-notes">
									<span class="notes-label">Delivery Note:</span>
									<p>{data.order.customer.notes}</p>
								</div>
							{/if}
						</div>
					</div>

					<div class="info-card dispatch-card">
						<h3 class="card-title">Dispatch Status</h3>
						<p class="dispatch-msg">
							Your garments are currently undergoing our multi-point textile inspection and will be prepared in our zero-plastic organic cotton garment sleeves.
						</p>
					</div>

					<div class="actions-wrap">
						<a href="/products" class="btn btn-primary btn-full">
							Continue Exploring Catalog
						</a>
						<a href="/" class="btn btn-secondary btn-full">
							Back to Homepage
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.order-page {
		padding: 3rem 0 6rem;
		background: var(--bg-subtle);
		flex: 1;
	}

	.order-receipt-card {
		background: var(--bg-surface);
		border-radius: var(--radius-md);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-sm);
		overflow: hidden;
		max-width: 960px;
		margin: 0 auto;
	}

	.receipt-header {
		padding: 3.5rem 2rem 2.5rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		background: var(--bg-surface);
		border-bottom: 1px solid var(--border-subtle);
	}

	.success-icon-wrap {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: var(--status-success-bg);
		color: var(--status-success);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 1.25rem;
	}

	.status-pill {
		display: inline-block;
		font-size: 0.725rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		background: var(--status-success-bg);
		color: var(--status-success);
		padding: 0.25rem 0.75rem;
		border-radius: var(--radius-full);
		margin-bottom: 0.75rem;
	}

	.receipt-title {
		font-family: var(--font-serif);
		font-size: clamp(2rem, 3.5vw, 2.75rem);
		font-weight: 400;
		margin-bottom: 0.5rem;
	}

	.receipt-sub {
		font-size: 0.95rem;
		color: var(--text-secondary);
		max-width: 520px;
		line-height: 1.5;
	}

	.meta-bar {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem;
		padding: 1.5rem 2rem;
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	@media (min-width: 768px) {
		.meta-bar {
			grid-template-columns: repeat(4, 1fr);
		}
	}

	.meta-item {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.meta-label {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
	}

	.meta-val {
		font-size: 0.9rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.font-mono {
		font-family: monospace;
	}

	.receipt-body-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2.5rem;
		padding: 2.5rem 2rem;
	}

	@media (min-width: 860px) {
		.receipt-body-grid {
			grid-template-columns: 1.3fr 0.9fr;
			gap: 3.5rem;
		}
	}

	.col-heading {
		font-family: var(--font-serif);
		font-size: 1.35rem;
		font-weight: 500;
		margin-bottom: 1.25rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.ordered-items-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2rem;
	}

	.ordered-item-row {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.item-pic {
		width: 64px;
		height: 80px;
		background: var(--bg-muted);
		border-radius: var(--radius-sm);
		overflow: hidden;
		flex-shrink: 0;
	}

	.item-pic img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.item-text {
		flex: 1;
	}

	.item-name {
		font-size: 0.925rem;
		font-weight: 600;
	}

	.item-name a:hover {
		color: var(--text-secondary);
	}

	.item-specs {
		font-size: 0.775rem;
		color: var(--text-secondary);
		display: flex;
		gap: 0.35rem;
		margin-top: 0.2rem;
	}

	.item-price {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.item-line-total {
		font-size: 0.95rem;
		font-weight: 700;
	}

	.totals-breakdown {
		background: var(--bg-subtle);
		padding: 1.5rem;
		border-radius: var(--radius-sm);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.tot-row {
		display: flex;
		justify-content: space-between;
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.free-text {
		color: var(--status-success);
		font-weight: 700;
	}

	.total-amount {
		border-top: 1px solid var(--border-default);
		padding-top: 0.75rem;
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.paid-val {
		font-size: 1.25rem;
	}

	.shipping-info-col {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.info-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-sm);
		padding: 1.5rem;
	}

	.dispatch-card {
		background: var(--bg-subtle);
	}

	.card-title {
		font-size: 0.825rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-primary);
		margin-bottom: 1rem;
	}

	.address-details {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.recipient-name {
		font-weight: 700;
		color: var(--text-primary);
		font-size: 0.95rem;
		margin-bottom: 0.25rem;
	}

	.phone-line {
		margin-top: 0.5rem;
		color: var(--text-muted);
	}

	.delivery-notes {
		margin-top: 0.75rem;
		padding: 0.75rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
		font-size: 0.8rem;
	}

	.notes-label {
		font-weight: 600;
		display: block;
		margin-bottom: 0.25rem;
	}

	.dispatch-msg {
		font-size: 0.85rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.actions-wrap {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
</style>
