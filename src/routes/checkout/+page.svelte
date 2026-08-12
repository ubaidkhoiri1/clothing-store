<script lang="ts">
	import { enhance } from '$app/forms';
	import { cart } from '$lib/state/cart.svelte';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let isSubmitting = $state(false);
	let selectedPayment = $state('Credit / Debit Card');

	let email = $state('');
	let fullName = $state('');

	$effect(() => {
		if (data?.user?.email) email = data.user.email;
		if (data?.user?.fullName) fullName = data.user.fullName;
		if (form?.values?.email) email = form.values.email;
		if (form?.values?.fullName) fullName = form.values.fullName;
	});

	const cartItemsPayload = $derived(
		JSON.stringify(
			cart.items.map((item) => ({
				productId: item.productId,
				variantId: item.variantId,
				quantity: item.quantity
			}))
		)
	);
</script>

<svelte:head>
	<title>Express Checkout — ATELIER STUDIO</title>
	<meta name="description" content="Complete your order securely." />
</svelte:head>

<div class="checkout-page">
	<div class="container">
		<header class="checkout-header">
			<a href="/" class="brand-link">
				<span class="brand-name">ATELIER</span>
				<span class="brand-sub">STUDIO</span>
			</a>
			<h1 class="checkout-title">Secure Checkout</h1>
			<p class="checkout-sub">Enter shipping information to confirm your order.</p>
		</header>

		{#if cart.items.length === 0}
			<div class="empty-checkout">
				<h2 class="empty-title">Your Bag is Empty</h2>
				<p class="empty-desc">You don't have any items ready for checkout.</p>
				<a href="/products" class="btn btn-primary">Return to Catalog</a>
			</div>
		{:else}
			<div class="checkout-grid">
				<!-- Left: Shipping & Payment Form -->
				<div class="checkout-form-column">
					{#if form?.error}
						<div class="form-error-banner" role="alert">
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
						use:enhance={() => {
							isSubmitting = true;
							return async ({ update }) => {
								isSubmitting = false;
								await update();
								// Clear cart on successful submission
								cart.clearCart();
							};
						}}
						class="checkout-form"
					>
						<!-- Hidden Cart Payload -->
						<input type="hidden" name="cartItemsJson" value={cartItemsPayload} />
						<input type="hidden" name="paymentMethod" value={selectedPayment} />

						<!-- Section 1: Customer Contact -->
						<div class="form-section">
							<h2 class="section-title">01. Contact Information</h2>
							<div class="form-grid">
								<div class="form-group span-full">
									<label for="email" class="form-label">Email Address *</label>
									<input
										type="email"
										id="email"
										name="email"
										required
										placeholder="e.g. alexander@example.com"
										bind:value={email}
										class="form-input"
									/>
									<span class="field-hint">Order confirmation & tracking details will be sent here.</span>
								</div>
								<div class="form-group span-full">
									<label for="phone" class="form-label">Phone Number (Optional)</label>
									<input
										type="tel"
										id="phone"
										name="phone"
										placeholder="+1 (555) 000-0000"
										value={form?.values?.phone || ''}
										class="form-input"
									/>
								</div>
							</div>
						</div>

						<!-- Section 2: Delivery Address -->
						<div class="form-section">
							<h2 class="section-title">02. Shipping Address</h2>
							<div class="form-grid">
								<div class="form-group span-full">
									<label for="fullName" class="form-label">Full Name *</label>
									<input
										type="text"
										id="fullName"
										name="fullName"
										required
										placeholder="e.g. Alexander Vance"
										bind:value={fullName}
										class="form-input"
									/>
								</div>
								<div class="form-group span-full">
									<label for="address" class="form-label">Street Address *</label>
									<input
										type="text"
										id="address"
										name="address"
										required
										placeholder="e.g. 742 Evergreen Terrace, Apt 4B"
										value={form?.values?.address || ''}
										class="form-input"
									/>
								</div>
								<div class="form-group">
									<label for="city" class="form-label">City / Region *</label>
									<input
										type="text"
										id="city"
										name="city"
										required
										placeholder="e.g. New York"
										value={form?.values?.city || ''}
										class="form-input"
									/>
								</div>
								<div class="form-group">
									<label for="postalCode" class="form-label">Postal / ZIP Code *</label>
									<input
										type="text"
										id="postalCode"
										name="postalCode"
										required
										placeholder="e.g. 10001"
										value={form?.values?.postalCode || ''}
										class="form-input"
									/>
								</div>
								<div class="form-group span-full">
									<label for="country" class="form-label">Country *</label>
									<select id="country" name="country" class="form-select">
										<option value="United States">United States</option>
										<option value="Canada">Canada</option>
										<option value="United Kingdom">United Kingdom</option>
										<option value="Germany">Germany</option>
										<option value="France">France</option>
										<option value="Japan">Japan</option>
										<option value="Indonesia">Indonesia</option>
										<option value="Australia">Australia</option>
									</select>
								</div>
								<div class="form-group span-full">
									<label for="notes" class="form-label">Delivery Instructions (Optional)</label>
									<textarea
										id="notes"
										name="notes"
										rows="2"
										placeholder="e.g. Gate code #1234 or leave with reception"
										class="form-textarea"
									>{form?.values?.notes || ''}</textarea>
								</div>
							</div>
						</div>

						<!-- Section 3: Payment Method -->
						<div class="form-section">
							<h2 class="section-title">03. Payment Simulation</h2>
							<div class="payment-options">
								<label class="payment-card" class:active={selectedPayment === 'Credit / Debit Card'}>
									<input
										type="radio"
										name="paymentSelection"
										value="Credit / Debit Card"
										checked={selectedPayment === 'Credit / Debit Card'}
										onchange={() => (selectedPayment = 'Credit / Debit Card')}
									/>
									<div class="payment-content">
										<span class="payment-name">Credit / Debit Card</span>
										<span class="payment-desc">Visa, Mastercard, American Express (Simulated Instant Clearance)</span>
									</div>
								</label>

								<label class="payment-card" class:active={selectedPayment === 'Bank Transfer / Wire'}>
									<input
										type="radio"
										name="paymentSelection"
										value="Bank Transfer / Wire"
										checked={selectedPayment === 'Bank Transfer / Wire'}
										onchange={() => (selectedPayment = 'Bank Transfer / Wire')}
									/>
									<div class="payment-content">
										<span class="payment-name">Direct Wire / Electronic Transfer</span>
										<span class="payment-desc">Instant verification upon order confirmation</span>
									</div>
								</label>
							</div>
						</div>

						<div class="submit-wrap">
							<button
								type="submit"
								class="btn btn-primary btn-lg btn-full place-order-btn"
								disabled={isSubmitting}
							>
								{#if isSubmitting}
									<span class="spinner"></span> Processing Order...
								{:else}
									Authorize & Place Order • ${cart.grandTotal.toFixed(2)}
								{/if}
							</button>
							<p class="terms-note">
								By placing this order, you agree to ATELIER STUDIO's Terms of Service and 30-Day Return Policy.
							</p>
						</div>
					</form>
				</div>

				<!-- Right: Order Summary Breakdown -->
				<div class="checkout-summary-column">
					<div class="order-preview-card">
						<h2 class="preview-title">Bag Summary ({cart.totalItemsCount})</h2>

						<div class="preview-items-list">
							{#each cart.items as item (item.productId + item.variantId)}
								<div class="preview-item">
									<div class="preview-img-wrap">
										<img src={item.image} alt={item.title} class="preview-img" />
										<span class="qty-pill">{item.quantity}</span>
									</div>
									<div class="preview-meta">
										<h4 class="preview-item-name">{item.title}</h4>
										<p class="preview-item-sub">{item.color} / {item.size}</p>
									</div>
									<span class="preview-item-price">${(item.unitPrice * item.quantity).toFixed(2)}</span>
								</div>
							{/each}
						</div>

						<div class="preview-calculations">
							<div class="calc-row">
								<span>Subtotal</span>
								<span class="calc-val">${cart.subtotal.toFixed(2)}</span>
							</div>
							<div class="calc-row">
								<span>Shipping</span>
								<span class="calc-val">
									{#if cart.shippingFee === 0}
										<span class="free-badge">FREE</span>
									{:else}
										${cart.shippingFee.toFixed(2)}
									{/if}
								</span>
							</div>
							<div class="calc-row grand-total-row">
								<span>Total Amount</span>
								<span class="calc-val grand-val">${cart.grandTotal.toFixed(2)}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.checkout-page {
		padding: 2.5rem 0 6rem;
	}

	.checkout-header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.brand-link {
		display: inline-flex;
		align-items: baseline;
		gap: 0.375rem;
		margin-bottom: 0.75rem;
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 500;
	}

	.brand-sub {
		font-size: 0.6rem;
		font-weight: 700;
		letter-spacing: 0.25em;
		color: var(--text-muted);
	}

	.checkout-title {
		font-family: var(--font-serif);
		font-size: clamp(2rem, 3.5vw, 2.75rem);
		font-weight: 400;
	}

	.checkout-sub {
		font-size: 0.9rem;
		color: var(--text-secondary);
		margin-top: 0.25rem;
	}

	.empty-checkout {
		text-align: center;
		padding: 4rem 1.5rem;
		background: var(--bg-surface);
		border-radius: var(--radius-md);
		max-width: 500px;
		margin: 0 auto;
	}

	.empty-title {
		font-family: var(--font-serif);
		font-size: 1.75rem;
		margin-bottom: 0.5rem;
	}

	.empty-desc {
		font-size: 0.9rem;
		color: var(--text-secondary);
		margin-bottom: 1.5rem;
	}

	.checkout-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
		align-items: start;
	}

	@media (min-width: 960px) {
		.checkout-grid {
			grid-template-columns: 1.3fr 0.9fr;
			gap: 4rem;
		}
	}

	.form-error-banner {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 1rem 1.25rem;
		background: var(--status-danger-bg);
		color: var(--status-danger);
		border: 1px solid rgba(185, 28, 28, 0.2);
		border-radius: var(--radius-sm);
		font-size: 0.875rem;
		font-weight: 500;
		margin-bottom: 2rem;
	}

	.form-section {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 2rem;
		margin-bottom: 2rem;
	}

	.section-title {
		font-size: 0.9rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-primary);
		margin-bottom: 1.5rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.form-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.25rem;
	}

	.span-full {
		grid-column: 1 / -1;
	}

	.field-hint {
		font-size: 0.75rem;
		color: var(--text-muted);
		margin-top: 0.25rem;
	}

	.payment-options {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.payment-card {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		padding: 1rem 1.25rem;
		border: 1.5px solid var(--border-default);
		border-radius: var(--radius-sm);
		cursor: pointer;
		transition: all var(--duration-fast) ease;
	}

	.payment-card:hover {
		border-color: var(--border-focus);
	}

	.payment-card.active {
		border-color: var(--bg-dark);
		background: var(--bg-subtle);
	}

	.payment-card input {
		margin-top: 0.25rem;
	}

	.payment-content {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.payment-name {
		font-size: 0.9rem;
		font-weight: 600;
	}

	.payment-desc {
		font-size: 0.775rem;
		color: var(--text-muted);
	}

	.submit-wrap {
		margin-top: 1rem;
	}

	.place-order-btn {
		height: 52px;
		font-size: 1.05rem;
	}

	.terms-note {
		font-size: 0.75rem;
		color: var(--text-muted);
		text-align: center;
		margin-top: 0.75rem;
		line-height: 1.4;
	}

	.order-preview-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 2rem;
		position: sticky;
		top: 6rem;
	}

	.preview-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 500;
		margin-bottom: 1.5rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.preview-items-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-bottom: 2rem;
		max-height: 380px;
		overflow-y: auto;
		padding-right: 0.25rem;
	}

	.preview-item {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.preview-img-wrap {
		width: 60px;
		height: 75px;
		background: var(--bg-muted);
		border-radius: var(--radius-sm);
		overflow: hidden;
		position: relative;
		flex-shrink: 0;
	}

	.preview-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.qty-pill {
		position: absolute;
		top: 3px;
		right: 3px;
		background: var(--bg-dark);
		color: var(--text-inverse);
		font-size: 0.65rem;
		font-weight: 700;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.preview-meta {
		flex: 1;
	}

	.preview-item-name {
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.3;
	}

	.preview-item-sub {
		font-size: 0.775rem;
		color: var(--text-muted);
	}

	.preview-item-price {
		font-size: 0.9rem;
		font-weight: 700;
	}

	.preview-calculations {
		border-top: 1px solid var(--border-subtle);
		padding-top: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
	}

	.calc-row {
		display: flex;
		justify-content: space-between;
		font-size: 0.875rem;
		color: var(--text-secondary);
	}

	.calc-val {
		font-weight: 600;
		color: var(--text-primary);
	}

	.free-badge {
		color: var(--status-success);
		font-weight: 700;
	}

	.grand-total-row {
		border-top: 1px solid var(--border-subtle);
		padding-top: 1rem;
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.grand-val {
		font-size: 1.35rem;
	}

	.spinner {
		width: 16px;
		height: 16px;
		border: 2px solid rgba(255, 255, 255, 0.3);
		border-top-color: #ffffff;
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
		display: inline-block;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
