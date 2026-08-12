<script lang="ts">
	import { cart } from '$lib/state/cart.svelte';

	const freeShippingThreshold = 100;
	const amountRemainingForFreeShipping = $derived(
		Math.max(0, freeShippingThreshold - cart.subtotal)
	);
	const shippingProgressPercent = $derived(
		Math.min(100, (cart.subtotal / freeShippingThreshold) * 100)
	);

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			cart.closeDrawer();
		}
	}
</script>

{#if cart.isDrawerOpen}
	<!-- Backdrop -->
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="drawer-backdrop"
		onclick={handleBackdropClick}
		role="presentation"
		tabindex="-1"
	>
		<!-- Slide-over panel -->
		<div
			class="drawer-panel"
			role="dialog"
			aria-modal="true"
			aria-label="Your Shopping Bag"
		>
			<!-- Header -->
			<div class="drawer-header">
				<div class="header-title-wrap">
					<h2 class="drawer-title">Shopping Bag</h2>
					<span class="items-count">({cart.totalItemsCount} {cart.totalItemsCount === 1 ? 'item' : 'items'})</span>
				</div>
				<button class="close-btn" onclick={() => cart.closeDrawer()} aria-label="Close bag">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>

			<!-- Free Shipping Bar -->
			{#if cart.items.length > 0}
				<div class="shipping-tracker">
					{#if amountRemainingForFreeShipping === 0}
						<p class="shipping-msg unlocked">
							<span class="sparkle">✦</span> You have unlocked <strong>Free Worldwide Shipping</strong>!
						</p>
					{:else}
						<p class="shipping-msg">
							Add <strong>${amountRemainingForFreeShipping.toFixed(2)}</strong> more to unlock Free Shipping
						</p>
					{/if}
					<div class="progress-track">
						<div class="progress-bar" style="width: {shippingProgressPercent}%;"></div>
					</div>
				</div>
			{/if}

			<!-- Body / Item List -->
			<div class="drawer-body">
				{#if !cart.isLoggedIn}
					<div class="empty-bag">
						<div class="empty-icon">
							<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
								<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
								<line x1="3" y1="6" x2="21" y2="6"></line>
								<path d="M16 10a4 4 0 0 1-8 0"></path>
							</svg>
						</div>
						<h3 class="empty-title">Your Bag is Empty</h3>
						<p class="empty-desc">Please sign in to your account to add garments, save pieces, and proceed to checkout.</p>
						<div class="empty-actions">
							<a
								href="/login?redirectTo=/products"
								class="btn btn-primary btn-sm"
								onclick={() => cart.closeDrawer()}
							>
								Sign In to Shop
							</a>
							<a
								href="/products"
								class="btn btn-outline btn-sm"
								onclick={() => cart.closeDrawer()}
							>
								Explore Catalog
							</a>
						</div>
					</div>
				{:else if cart.items.length === 0}
					<div class="empty-bag">
						<div class="empty-icon">
							<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
								<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
								<line x1="3" y1="6" x2="21" y2="6"></line>
								<path d="M16 10a4 4 0 0 1-8 0"></path>
							</svg>
						</div>
						<h3 class="empty-title">Your Bag is Empty</h3>
						<p class="empty-desc">Discover our latest collection of timeless essentials and tailored garments.</p>
						<a
							href="/products"
							class="btn btn-primary btn-sm"
							onclick={() => cart.closeDrawer()}
						>
							Explore Catalog
						</a>
					</div>
				{:else}
					<div class="items-list">
						{#each cart.items as item (item.productId + item.variantId)}
							<div class="cart-item-row">
								<a
									href="/products/{item.slug}"
									class="item-img-link"
									onclick={() => cart.closeDrawer()}
								>
									<img src={item.image} alt={item.title} class="item-img" />
								</a>

								<div class="item-info">
									<div class="item-title-row">
										<h4 class="item-title">
											<a href="/products/{item.slug}" onclick={() => cart.closeDrawer()}>
												{item.title}
											</a>
										</h4>
										<button
											class="remove-btn"
											onclick={() => cart.removeItem(item.productId, item.variantId)}
											aria-label="Remove item"
										>
											<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
												<polyline points="3 6 5 6 21 6"></polyline>
												<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
											</svg>
										</button>
									</div>

									<div class="item-variants">
										<span>{item.color}</span>
										<span class="dot">•</span>
										<span>Size: <strong>{item.size}</strong></span>
									</div>

									<div class="item-bottom-row">
										<!-- Quantity control -->
										<div class="item-qty-wrap">
											<button
												class="qty-btn"
												onclick={() => cart.updateQuantity(item.productId, item.variantId, -1)}
												aria-label="Decrease quantity"
											>
												–
											</button>
											<span class="qty-num">{item.quantity}</span>
											<button
												class="qty-btn"
												disabled={item.quantity >= item.maxStock}
												onclick={() => cart.updateQuantity(item.productId, item.variantId, 1)}
												aria-label="Increase quantity"
											>
												+
											</button>
										</div>

										<span class="item-subtotal">${(item.unitPrice * item.quantity).toFixed(2)}</span>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Footer / Checkout CTA -->
			{#if cart.items.length > 0}
				<div class="drawer-footer">
					<div class="summary-line">
						<span class="summary-label">Subtotal</span>
						<span class="summary-val">${cart.subtotal.toFixed(2)}</span>
					</div>
					<div class="summary-line">
						<span class="summary-label">Estimated Shipping</span>
						<span class="summary-val">
							{#if cart.shippingFee === 0}
								<span class="text-free">FREE</span>
							{:else}
								${cart.shippingFee.toFixed(2)}
							{/if}
						</span>
					</div>
					<div class="summary-line total-line">
						<span class="summary-label">Estimated Total</span>
						<span class="summary-val grand-val">${cart.grandTotal.toFixed(2)}</span>
					</div>

					<div class="checkout-actions">
						<a
							href="/checkout"
							class="btn btn-primary btn-lg btn-full"
							onclick={() => cart.closeDrawer()}
						>
							Proceed to Checkout • ${cart.grandTotal.toFixed(2)}
						</a>
						<a
							href="/cart"
							class="btn btn-ghost btn-sm btn-full view-cart-link"
							onclick={() => cart.closeDrawer()}
						>
							View Full Bag & Details
						</a>
					</div>
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.drawer-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.45);
		backdrop-filter: blur(4px);
		z-index: 200;
		display: flex;
		justify-content: flex-end;
		animation: fadeIn 0.2s ease-out;
	}

	.drawer-panel {
		width: 100%;
		max-width: 440px;
		height: 100%;
		background: var(--bg-surface);
		display: flex;
		flex-direction: column;
		box-shadow: var(--shadow-drawer);
		animation: slideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.drawer-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.25rem 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.header-title-wrap {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
	}

	.drawer-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 500;
	}

	.items-count {
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.close-btn {
		color: var(--text-secondary);
		padding: 0.375rem;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius-sm);
		transition: background var(--duration-fast) ease;
	}

	.close-btn:hover {
		background: var(--bg-subtle);
		color: var(--text-primary);
	}

	.shipping-tracker {
		padding: 0.75rem 1.5rem;
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.shipping-msg {
		font-size: 0.775rem;
		color: var(--text-secondary);
		margin-bottom: 0.375rem;
	}

	.shipping-msg.unlocked {
		color: var(--status-success);
		font-weight: 500;
	}

	.sparkle {
		color: #eab308;
	}

	.progress-track {
		height: 4px;
		background: var(--border-default);
		border-radius: var(--radius-full);
		overflow: hidden;
	}

	.progress-bar {
		height: 100%;
		background: var(--bg-dark);
		transition: width 0.3s ease;
	}

	.drawer-body {
		flex: 1;
		overflow-y: auto;
		padding: 1.5rem;
	}

	.empty-bag {
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2rem 0;
	}

	.empty-icon {
		color: var(--text-muted);
		margin-bottom: 1rem;
	}

	.empty-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		margin-bottom: 0.5rem;
	}

	.empty-desc {
		font-size: 0.875rem;
		color: var(--text-secondary);
		max-width: 280px;
		margin-bottom: 1.5rem;
	}

	.empty-actions {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
		width: 100%;
		max-width: 240px;
	}

	.items-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.cart-item-row {
		display: flex;
		gap: 1rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.item-img-link {
		width: 72px;
		height: 90px;
		flex-shrink: 0;
		background: var(--bg-muted);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}

	.item-img {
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

	.item-title-row {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.item-title {
		font-size: 0.9rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.item-title a:hover {
		color: var(--text-secondary);
	}

	.remove-btn {
		color: var(--text-muted);
		padding: 0.25rem;
		transition: color var(--duration-fast) ease;
	}

	.remove-btn:hover {
		color: var(--status-danger);
	}

	.item-variants {
		font-size: 0.775rem;
		color: var(--text-secondary);
		display: flex;
		align-items: center;
		gap: 0.375rem;
	}

	.dot {
		opacity: 0.4;
	}

	.item-bottom-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: auto;
		padding-top: 0.5rem;
	}

	.item-qty-wrap {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		height: 28px;
		background: var(--bg-surface);
	}

	.qty-btn {
		width: 26px;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.9rem;
		color: var(--text-secondary);
	}

	.qty-btn:hover:not(:disabled) {
		background: var(--bg-subtle);
	}

	.qty-num {
		width: 22px;
		text-align: center;
		font-size: 0.8rem;
		font-weight: 600;
	}

	.item-subtotal {
		font-size: 0.9rem;
		font-weight: 700;
	}

	.drawer-footer {
		padding: 1.25rem 1.5rem;
		background: var(--bg-subtle);
		border-top: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.summary-line {
		display: flex;
		justify-content: space-between;
		font-size: 0.85rem;
		color: var(--text-secondary);
	}

	.summary-val {
		font-weight: 600;
		color: var(--text-primary);
	}

	.text-free {
		color: var(--status-success);
		font-weight: 700;
	}

	.total-line {
		padding-top: 0.5rem;
		border-top: 1px solid var(--border-subtle);
		font-size: 1rem;
		color: var(--text-primary);
		font-weight: 700;
	}

	.grand-val {
		font-size: 1.125rem;
	}

	.checkout-actions {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.view-cart-link {
		text-decoration: underline;
		font-weight: 500;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes slideIn {
		from {
			transform: translateX(100%);
		}
		to {
			transform: translateX(0);
		}
	}
</style>
