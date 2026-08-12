<script lang="ts">
	import { toast } from '$lib/state/toast.svelte';

	let newsletterEmail = $state('');

	function handleSubscribe(e: SubmitEvent) {
		e.preventDefault();
		if (!newsletterEmail || !newsletterEmail.includes('@')) {
			toast.error('Please enter a valid email address.');
			return;
		}
		toast.success('Thank you for subscribing to our private editorial list.');
		newsletterEmail = '';
	}
</script>

<footer class="site-footer">
	<div class="container">
		<div class="footer-grid">
			<!-- Column 1: Brand -->
			<div class="footer-brand">
				<a href="/" class="brand-logo">
					<span class="brand-name">ATELIER</span>
					<span class="brand-sub">STUDIO</span>
				</a>
				<p class="brand-desc">
					Dedicated to the pursuit of timeless proportions, heirloom quality textiles, and enduring silhouettes. Designed with intent, crafted for permanence.
				</p>
				<div class="service-points">
					<div class="service-item">
						<span class="service-icon">✦</span>
						<span>Complimentary worldwide shipping over $100</span>
					</div>
					<div class="service-item">
						<span class="service-icon">✦</span>
						<span>Ethical, single-origin European mills</span>
					</div>
				</div>
			</div>

			<!-- Column 2: Collections -->
			<div class="footer-col">
				<h4 class="col-title">Collections</h4>
				<ul class="col-links">
					<li><a href="/products">All Garments</a></li>
					<li><a href="/products?category=men">Men's Capsule</a></li>
					<li><a href="/products?category=women">Women's Tailoring</a></li>
					<li><a href="/products?category=outerwear">Outerwear & Coats</a></li>
					<li><a href="/products?category=accessories">Leather & Accessories</a></li>
				</ul>
			</div>

			<!-- Column 3: Client Care -->
			<div class="footer-col">
				<h4 class="col-title">Client Care</h4>
				<ul class="col-links">
					<li><a href="/cart">Your Bag</a></li>
					<li><a href="/products">Size & Fit Guide</a></li>
					<li><a href="/products">Shipping & Deliveries</a></li>
					<li><a href="/admin/products">Admin Dashboard</a></li>
					<li><a href="/products">Garment Care Manual</a></li>
				</ul>
			</div>

			<!-- Column 4: Newsletter -->
			<div class="footer-col newsletter-col">
				<h4 class="col-title">The Atelier Journal</h4>
				<p class="newsletter-desc">
					Receive private invitations to seasonal capsule releases and textile essays.
				</p>
				<form class="newsletter-form" onsubmit={handleSubscribe}>
					<input
						type="email"
						placeholder="Enter your email address"
						bind:value={newsletterEmail}
						required
						class="form-input newsletter-input"
					/>
					<button type="submit" class="btn btn-primary btn-sm newsletter-btn">
						Subscribe
					</button>
				</form>
			</div>
		</div>

		<div class="footer-bottom">
			<p class="copyright">
				&copy; {new Date().getFullYear()} ATELIER STUDIO INC. ALL RIGHTS RESERVED.
			</p>
			<div class="legal-links">
				<a href="/products">Privacy Policy</a>
				<a href="/products">Terms of Service</a>
				<a href="/products">Accessibility</a>
			</div>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		background-color: var(--bg-dark);
		color: var(--text-inverse);
		padding-top: 5rem;
		padding-bottom: 2.5rem;
		margin-top: auto;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
	}

	.footer-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
		margin-bottom: 4rem;
	}

	@media (min-width: 768px) {
		.footer-grid {
			grid-template-columns: 2fr 1fr 1fr 1.5fr;
			gap: 2.5rem;
		}
	}

	.brand-logo {
		display: inline-flex;
		align-items: baseline;
		gap: 0.375rem;
		margin-bottom: 1.25rem;
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.75rem;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--text-inverse);
	}

	.brand-sub {
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.25em;
		color: var(--text-light);
	}

	.brand-desc {
		font-size: 0.875rem;
		color: var(--text-light);
		line-height: 1.6;
		margin-bottom: 1.5rem;
		max-width: 380px;
	}

	.service-points {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: 0.8rem;
		color: #d4d4d8;
	}

	.service-item {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.service-icon {
		font-size: 0.65rem;
		color: #a1a1aa;
	}

	.col-title {
		font-size: 0.825rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-inverse);
		margin-bottom: 1.25rem;
	}

	.col-links {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.col-links a {
		font-size: 0.875rem;
		color: var(--text-light);
		transition: color var(--duration-fast) ease;
	}

	.col-links a:hover {
		color: #ffffff;
	}

	.newsletter-desc {
		font-size: 0.85rem;
		color: var(--text-light);
		margin-bottom: 1rem;
		line-height: 1.5;
	}

	.newsletter-form {
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
	}

	.newsletter-input {
		background: rgba(255, 255, 255, 0.08);
		border-color: rgba(255, 255, 255, 0.15);
		color: #ffffff;
	}

	.newsletter-input::placeholder {
		color: var(--text-muted);
	}

	.newsletter-input:focus {
		border-color: #ffffff;
		background: rgba(255, 255, 255, 0.12);
	}

	.newsletter-btn {
		background-color: #ffffff;
		color: #18181b;
		font-weight: 600;
	}

	.newsletter-btn:hover {
		background-color: #f4f4f5;
	}

	.footer-bottom {
		padding-top: 2rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		display: flex;
		flex-direction: column;
		gap: 1rem;
		align-items: center;
		justify-content: space-between;
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	@media (min-width: 640px) {
		.footer-bottom {
			flex-direction: row;
		}
	}

	.legal-links {
		display: flex;
		gap: 1.5rem;
	}

	.legal-links a:hover {
		color: #ffffff;
	}
</style>
