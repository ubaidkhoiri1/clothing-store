<script lang="ts">
	import { cart } from '$lib/state/cart.svelte';

	const freeShippingThreshold = 100;
	const amountRemainingForFreeShipping = $derived(
		Math.max(0, freeShippingThreshold - cart.subtotal)
	);
</script>

<svelte:head>
	<title>Shopping Bag ({cart.totalItemsCount}) — ATELIER STUDIO</title>
	<meta name="description" content="Review your selected items and proceed to secure checkout." />
</svelte:head>

<div class="cart-page">
	<div class="container">
		<header class="cart-header">
			<h1 class="cart-title">Your Shopping Bag</h1>
			<p class="cart-sub">
				{#if cart.items.length > 0}
					Review your curated items before proceeding to secure checkout.
				{:else}
					Your bag is currently empty.
				{/if}
			</p>
		</header>

		{#if !cart.isLoggedIn}
			<div class="empty-cart-state">
				<div class="empty-icon-wrap">
					<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
						<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
						<line x1="3" y1="6" x2="21" y2="6"></line>
						<path d="M16 10a4 4 0 0 1-8 0"></path>
					</svg>
				</div>
				<h2 class="empty-heading">Your Shopping Bag is Empty</h2>
				<p class="empty-text">Please sign in to your client account to view saved garments, add new pieces, and proceed to checkout.</p>
				<div class="empty-cart-actions">
					<a href="/login?redirectTo=/products" class="btn btn-primary btn-lg">Sign In to Shop</a>
					<a href="/products" class="btn btn-outline btn-lg">Explore The Catalog</a>
				</div>
			</div>
		{:else if cart.items.length === 0}
			<div class="empty-cart-state">
				<div class="empty-icon-wrap">
					<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
						<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
						<line x1="3" y1="6" x2="21" y2="6"></line>
						<path d="M16 10a4 4 0 0 1-8 0"></path>
					</svg>
				</div>
				<h2 class="empty-heading">No Garments in Bag</h2>
				<p class="empty-text">Your bag awaits. Discover our latest seasonal arrivals and foundational wardrobe pieces.</p>
				<a href="/products" class="btn btn-primary btn-lg">Explore The Catalog</a>
			</div>
		{:else}
			<div class="cart-layout">
				<!-- Left: Items list -->
				<div class="cart-items-column">
					{#if amountRemainingForFreeShipping > 0}
						<div class="free-shipping-banner">
							<span>✦ Add <strong>${amountRemainingForFreeShipping.toFixed(2)}</strong> more to unlock <strong>Complimentary Worldwide Shipping</strong>.</span>
						</div>
					{:else}
						<div class="free-shipping-banner unlocked">
							<span>✦ You have unlocked <strong>Complimentary Worldwide Shipping</strong>!</span>
						</div>
					{/if}

					<div class="items-table">
						{#each cart.items as item (item.productId + item.variantId)}
							<div class="cart-row">
								<a href="/products/{item.slug}" class="item-thumbnail">
									<img src={item.image} alt={item.title} />
								</a>

								<div class="item-main-details">
									<div class="title-and-remove">
										<div>
											<h3 class="row-title">
												<a href="/products/{item.slug}">{item.title}</a>
											</h3>
											<p class="row-subtitle">{item.subtitle}</p>
										</div>
										<button
											type="button"
											class="remove-item-btn"
											onclick={() => cart.removeItem(item.productId, item.variantId)}
											aria-label="Remove {item.title}"
										>
											<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
												<polyline points="3 6 5 6 21 6"></polyline>
												<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
											</svg>
										</button>
									</div>

									<div class="row-variant-tags">
										<span class="variant-tag">Color: {item.color}</span>
										<span class="variant-tag">Size: <strong>{item.size}</strong></span>
									</div>

									<div class="row-controls">
										<div class="qty-stepper">
											<button
												type="button"
												class="stepper-btn"
												onclick={() => cart.updateQuantity(item.productId, item.variantId, -1)}
												aria-label="Decrease quantity"
											>
												–
											</button>
											<span class="stepper-count">{item.quantity}</span>
											<button
												type="button"
												class="stepper-btn"
												disabled={item.quantity >= item.maxStock}
												onclick={() => cart.updateQuantity(item.productId, item.variantId, 1)}
												aria-label="Increase quantity"
											>
												+
											</button>
										</div>

										<div class="price-breakdown">
											<span class="unit-price">${item.unitPrice} each</span>
											<span class="line-total">${(item.unitPrice * item.quantity).toFixed(2)}</span>
										</div>
									</div>
								</div>
							</div>
						{/each}
					</div>

					<div class="cart-actions-bottom">
						<button type="button" class="clear-cart-btn" onclick={() => cart.clearCart()}>
							Clear Entire Bag
						</button>
						<a href="/products" class="continue-link">← Continue Shopping</a>
					</div>
				</div>

				<!-- Right: Order Summary -->
				<div class="cart-summary-column">
					<div class="summary-card">
						<h2 class="summary-heading">Order Summary</h2>

						<div class="summary-rows">
							<div class="summary-row">
								<span>Subtotal</span>
								<span class="val">${cart.subtotal.toFixed(2)}</span>
							</div>

							<div class="summary-row">
								<span>Shipping</span>
								<span class="val">
									{#if cart.shippingFee === 0}
										<span class="free-text">FREE</span>
									{:else}
										${cart.shippingFee.toFixed(2)}
									{/if}
								</span>
							</div>

							<div class="summary-row total">
								<span>Estimated Total</span>
								<span class="val total-val">${cart.grandTotal.toFixed(2)}</span>
							</div>
						</div>

						<div class="checkout-btn-wrap">
							<a href="/checkout" class="btn btn-primary btn-lg btn-full">
								Proceed to Checkout
							</a>
						</div>

						<div class="assurances-list">
							<div class="assurance-item">
								<span>✦</span>
								<span>Encrypted 256-Bit SSL Checkout</span>
							</div>
							<div class="assurance-item">
								<span>✦</span>
								<span>Complimentary 30-Day Returns</span>
							</div>
							<div class="assurance-item">
								<span>✦</span>
								<span>Carbon-Neutral Global Courier Dispatch</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.cart-page {
		padding: 3rem 0 6rem;
	}

	.cart-header {
		margin-bottom: 3rem;
		text-align: center;
	}

	.cart-title {
		font-family: var(--font-serif);
		font-size: clamp(2.25rem, 4vw, 3.25rem);
		font-weight: 400;
	}

	.cart-sub {
		font-size: 0.95rem;
		color: var(--text-secondary);
		margin-top: 0.5rem;
	}

	.empty-cart-state {
		text-align: center;
		padding: 5rem 1.5rem;
		background: var(--bg-surface);
		border-radius: var(--radius-md);
		border: 1px dashed var(--border-default);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		max-width: 600px;
		margin: 0 auto;
	}

	.empty-icon-wrap {
		color: var(--text-muted);
	}

	.empty-heading {
		font-family: var(--font-serif);
		font-size: 1.75rem;
	}

	.empty-text {
		color: var(--text-secondary);
		font-size: 0.95rem;
		max-width: 400px;
		margin-bottom: 0.5rem;
	}

	.empty-cart-actions {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		justify-content: center;
		margin-top: 0.5rem;
	}

	.cart-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
		align-items: start;
	}

	@media (min-width: 960px) {
		.cart-layout {
			grid-template-columns: 1.4fr 0.8fr;
			gap: 3.5rem;
		}
	}

	.free-shipping-banner {
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
		padding: 0.875rem 1.25rem;
		border-radius: var(--radius-sm);
		font-size: 0.85rem;
		color: var(--text-primary);
		margin-bottom: 1.5rem;
	}

	.free-shipping-banner.unlocked {
		background: var(--status-success-bg);
		border-color: rgba(34, 197, 94, 0.2);
		color: var(--status-success);
	}

	.items-table {
		display: flex;
		flex-direction: column;
		background: var(--bg-surface);
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-subtle);
	}

	.cart-row {
		display: flex;
		gap: 1.25rem;
		padding: 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.cart-row:last-child {
		border-bottom: none;
	}

	.item-thumbnail {
		width: 100px;
		height: 130px;
		background: var(--bg-muted);
		border-radius: var(--radius-sm);
		overflow: hidden;
		flex-shrink: 0;
	}

	.item-thumbnail img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.item-main-details {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.title-and-remove {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.5rem;
	}

	.row-title {
		font-size: 1.05rem;
		font-weight: 600;
	}

	.row-title a:hover {
		color: var(--text-secondary);
	}

	.row-subtitle {
		font-size: 0.8rem;
		color: var(--text-muted);
		margin-top: 0.15rem;
	}

	.remove-item-btn {
		color: var(--text-muted);
		padding: 0.25rem;
		transition: color var(--duration-fast) ease;
	}

	.remove-item-btn:hover {
		color: var(--status-danger);
	}

	.row-variant-tags {
		display: flex;
		gap: 0.75rem;
		font-size: 0.8rem;
		color: var(--text-secondary);
	}

	.variant-tag {
		background: var(--bg-subtle);
		padding: 0.2rem 0.5rem;
		border-radius: 2px;
	}

	.row-controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: auto;
		padding-top: 0.75rem;
	}

	.qty-stepper {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--bg-surface);
		height: 36px;
	}

	.stepper-btn {
		width: 32px;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1rem;
		color: var(--text-secondary);
	}

	.stepper-btn:hover:not(:disabled) {
		background: var(--bg-subtle);
	}

	.stepper-count {
		width: 28px;
		text-align: center;
		font-size: 0.875rem;
		font-weight: 600;
	}

	.price-breakdown {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
	}

	.unit-price {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.line-total {
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.cart-actions-bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 1.5rem;
	}

	.clear-cart-btn {
		font-size: 0.825rem;
		color: var(--text-muted);
		text-decoration: underline;
	}

	.clear-cart-btn:hover {
		color: var(--status-danger);
	}

	.continue-link {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	/* Summary Card */
	.summary-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 2rem;
		position: sticky;
		top: 6rem;
	}

	.summary-heading {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 500;
		margin-bottom: 1.5rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.summary-rows {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.summary-row {
		display: flex;
		justify-content: space-between;
		font-size: 0.9rem;
		color: var(--text-secondary);
	}

	.summary-row .val {
		font-weight: 600;
		color: var(--text-primary);
	}

	.free-text {
		color: var(--status-success);
		font-weight: 700;
	}

	.summary-row.total {
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--text-primary);
		padding-top: 1rem;
		border-top: 1px solid var(--border-subtle);
	}

	.total-val {
		font-size: 1.35rem;
	}

	.checkout-btn-wrap {
		margin-bottom: 2rem;
	}

	.assurances-list {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
		font-size: 0.775rem;
		color: var(--text-muted);
		border-top: 1px solid var(--border-subtle);
		padding-top: 1.5rem;
	}

	.assurance-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
</style>
