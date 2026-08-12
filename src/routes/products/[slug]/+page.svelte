<script lang="ts">
	import type { PageData } from './$types';
	import ProductGallery from '$lib/components/product/ProductGallery.svelte';
	import VariantSelector from '$lib/components/product/VariantSelector.svelte';
	import ProductGrid from '$lib/components/product/ProductGrid.svelte';

	let { data }: { data: PageData } = $props();

	let isSizeGuideOpen = $state(false);
	let activeTab = $state<'details' | 'care' | 'shipping'>('details');
</script>

<svelte:head>
	<title>{data.product.title} — ATELIER STUDIO</title>
	<meta name="description" content={data.product.description} />
	<!-- OpenGraph Product Meta -->
	<meta property="og:title" content="{data.product.title} — ATELIER STUDIO" />
	<meta property="og:description" content={data.product.description} />
	<meta property="og:image" content={data.product.images[0]} />
	<meta property="og:type" content="product" />
</svelte:head>

<div class="pdp-page">
	<div class="container">
		<!-- Breadcrumbs -->
		<nav class="breadcrumbs" aria-label="Breadcrumb Navigation">
			<a href="/">Home</a>
			<span class="crumb-separator">/</span>
			<a href="/products">Catalog</a>
			<span class="crumb-separator">/</span>
			<a href="/products?category={data.product.category}">
				{data.product.category.toUpperCase()}
			</a>
			<span class="crumb-separator">/</span>
			<span class="current-crumb">{data.product.title}</span>
		</nav>

		<!-- Main PDP Two-Column Grid -->
		<div class="pdp-layout">
			<!-- Left: Image Gallery -->
			<div class="gallery-column">
				<ProductGallery images={data.product.images} title={data.product.title} />
			</div>

			<!-- Right: Product Purchase Area -->
			<div class="details-column">
				<div class="header-block">
					<div class="category-rating-row">
						<span class="category-tag">{data.product.category}</span>
						<div class="rating-badge" title="{data.product.rating} out of 5 stars">
							<span class="star-icon">★</span>
							<span class="rating-num">{data.product.rating}</span>
							<span class="reviews-num">({data.product.reviewsCount} reviews)</span>
						</div>
					</div>

					<h1 class="pdp-title">{data.product.title}</h1>
					<p class="pdp-subtitle">{data.product.subtitle}</p>

					<div class="price-row">
						<span class="base-price">${data.product.basePrice}</span>
						{#if data.product.compareAtPrice}
							<span class="compare-price">${data.product.compareAtPrice}</span>
							<span class="badge badge-warning">Save ${data.product.compareAtPrice - data.product.basePrice}</span>
						{/if}
					</div>
				</div>

				<p class="pdp-description">
					{data.product.description}
				</p>

				<!-- Size Guide Trigger -->
				<div class="size-guide-trigger-wrap">
					<button
						type="button"
						class="size-guide-link"
						onclick={() => (isSizeGuideOpen = true)}
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M21.3 8.7 8.7 21.3c-1 1-2.6 1-3.6 0l-1.4-1.4c-1-1-1-2.6 0-3.6L16.3 3.7c1-1 2.6-1 3.6 0l1.4 1.4c1 1 1 2.6 0 3.6z"></path>
							<path d="m7.5 10.5 2 2"></path>
							<path d="m10.5 7.5 2 2"></path>
							<path d="m13.5 4.5 2 2"></path>
						</svg>
						View Measurement & Fit Guide
					</button>
				</div>

				<!-- Variant Selector (Colors, Sizes, Real-time Stock & Add to Cart) -->
				<VariantSelector product={data.product} />

				<!-- Accordion / Information Tabs -->
				<div class="accordion-section">
					<div class="accordion-tabs" role="tablist">
						<button
							class="tab-btn"
							class:active={activeTab === 'details'}
							onclick={() => (activeTab = 'details')}
							role="tab"
						>
							Textile & Craft
						</button>
						<button
							class="tab-btn"
							class:active={activeTab === 'care'}
							onclick={() => (activeTab = 'care')}
							role="tab"
						>
							Garment Care
						</button>
						<button
							class="tab-btn"
							class:active={activeTab === 'shipping'}
							onclick={() => (activeTab = 'shipping')}
							role="tab"
						>
							Shipping & Delivery
						</button>
					</div>

					<div class="tab-content-panel">
						{#if activeTab === 'details'}
							<ul class="details-bullet-list">
								{#each data.product.details as detail}
									<li>{detail}</li>
								{/each}
							</ul>
						{:else if activeTab === 'care'}
							<ul class="details-bullet-list">
								{#each data.product.careInstructions as care}
									<li>{care}</li>
								{/each}
							</ul>
						{:else}
							<div class="shipping-tab-info">
								<p>✦ <strong>Complimentary Express Shipping</strong> on all orders over $100.</p>
								<p>✦ Standard domestic transit: 2–4 business days with carbon-neutral couriers.</p>
								<p>✦ Hassle-free 30-day returns and exchanges on unworn garments with original tags.</p>
							</div>
						{/if}
					</div>
				</div>
			</div>
		</div>

		<!-- Related Garments Grid -->
		{#if data.relatedProducts.length > 0}
			<section class="related-section">
				<ProductGrid
					products={data.relatedProducts}
					title="Complete The Look"
					subtitle="Pair with complementary tailoring and foundational layers."
				/>
			</section>
		{/if}
	</div>
</div>

<!-- Size Guide Modal -->
{#if isSizeGuideOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="modal-backdrop"
		onclick={(e) => e.target === e.currentTarget && (isSizeGuideOpen = false)}
		role="dialog"
		aria-modal="true"
		aria-label="Garment Sizing Guide"
		tabindex="-1"
	>
		<div class="modal-dialog">
			<div class="modal-header">
				<h3 class="modal-title">Garment Sizing Matrix</h3>
				<button class="modal-close" onclick={() => (isSizeGuideOpen = false)} aria-label="Close size guide">✕</button>
			</div>
			<div class="modal-body">
				<p class="guide-note">Measurements are displayed in inches (chest, shoulder width, and garment length). We recommend sizing up for an exaggerated drape.</p>
				<table class="size-table">
					<thead>
						<tr>
							<th>Size</th>
							<th>Chest (in)</th>
							<th>Shoulder (in)</th>
							<th>Length (in)</th>
							<th>Recommended Body</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td><strong>XS</strong></td>
							<td>36 – 38</td>
							<td>17.5</td>
							<td>27.0</td>
							<td>Slim / Petite</td>
						</tr>
						<tr>
							<td><strong>S</strong></td>
							<td>38 – 40</td>
							<td>18.0</td>
							<td>27.5</td>
							<td>Standard S</td>
						</tr>
						<tr>
							<td><strong>M</strong></td>
							<td>40 – 42</td>
							<td>18.5</td>
							<td>28.5</td>
							<td>Standard M</td>
						</tr>
						<tr>
							<td><strong>L</strong></td>
							<td>42 – 44</td>
							<td>19.2</td>
							<td>29.5</td>
							<td>Standard L</td>
						</tr>
						<tr>
							<td><strong>XL</strong></td>
							<td>44 – 47</td>
							<td>20.0</td>
							<td>30.5</td>
							<td>Broad / Tall</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	</div>
{/if}

<style>
	.pdp-page {
		padding: 2rem 0 6rem;
	}

	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.775rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
		margin-bottom: 2.5rem;
		overflow-x: auto;
		white-space: nowrap;
	}

	.breadcrumbs a:hover {
		color: var(--text-primary);
	}

	.crumb-separator {
		opacity: 0.4;
	}

	.current-crumb {
		color: var(--text-primary);
		font-weight: 600;
	}

	.pdp-layout {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
		align-items: start;
	}

	@media (min-width: 900px) {
		.pdp-layout {
			grid-template-columns: 1.1fr 0.9fr;
			gap: 4.5rem;
		}
	}

	.details-column {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.category-rating-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	.category-tag {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--text-muted);
	}

	.rating-badge {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.8rem;
	}

	.star-icon {
		color: #eab308;
	}

	.rating-num {
		font-weight: 700;
		color: var(--text-primary);
	}

	.reviews-num {
		color: var(--text-muted);
	}

	.pdp-title {
		font-family: var(--font-serif);
		font-size: clamp(2rem, 3.5vw, 2.75rem);
		line-height: 1.15;
		font-weight: 400;
		color: var(--text-primary);
	}

	.pdp-subtitle {
		font-size: 0.95rem;
		color: var(--text-secondary);
		margin-top: 0.25rem;
	}

	.price-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-top: 0.75rem;
	}

	.base-price {
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.compare-price {
		font-size: 1.125rem;
		color: var(--text-muted);
		text-decoration: line-through;
	}

	.pdp-description {
		font-size: 0.95rem;
		line-height: 1.65;
		color: var(--text-secondary);
	}

	.size-guide-trigger-wrap {
		display: flex;
		align-items: center;
	}

	.size-guide-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.825rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
		transition: color var(--duration-fast) ease;
	}

	.size-guide-link:hover {
		color: var(--text-secondary);
	}

	/* Accordion / Tab Section */
	.accordion-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 0.5rem;
	}

	.accordion-tabs {
		display: flex;
		border-bottom: 1px solid var(--border-default);
		gap: 1.5rem;
	}

	.tab-btn {
		padding: 0.625rem 0;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text-muted);
		position: relative;
		transition: color var(--duration-fast) ease;
	}

	.tab-btn:hover {
		color: var(--text-primary);
	}

	.tab-btn.active {
		color: var(--text-primary);
	}

	.tab-btn.active::after {
		content: '';
		position: absolute;
		bottom: -1px;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--bg-dark);
	}

	.tab-content-panel {
		padding-top: 0.5rem;
	}

	.details-bullet-list {
		list-style: square;
		padding-left: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--text-secondary);
		line-height: 1.5;
	}

	.shipping-tab-info {
		font-size: 0.875rem;
		color: var(--text-secondary);
		line-height: 1.6;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.related-section {
		margin-top: 6rem;
		padding-top: 4rem;
		border-top: 1px solid var(--border-subtle);
	}

	/* Modal */
	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(4px);
		z-index: 300;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
	}

	.modal-dialog {
		background: var(--bg-surface);
		width: 100%;
		max-width: 600px;
		border-radius: var(--radius-md);
		overflow: hidden;
		box-shadow: var(--shadow-xl);
		animation: modalPop 0.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.25rem 1.5rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.modal-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
	}

	.modal-close {
		font-size: 1.25rem;
		color: var(--text-muted);
		padding: 0.25rem;
	}

	.modal-close:hover {
		color: var(--text-primary);
	}

	.modal-body {
		padding: 1.5rem;
	}

	.guide-note {
		font-size: 0.825rem;
		color: var(--text-secondary);
		margin-bottom: 1.25rem;
		line-height: 1.5;
	}

	.size-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.85rem;
	}

	.size-table th,
	.size-table td {
		padding: 0.75rem 0.875rem;
		text-align: left;
		border-bottom: 1px solid var(--border-subtle);
	}

	.size-table th {
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		background: var(--bg-subtle);
		color: var(--text-secondary);
		font-size: 0.75rem;
	}

	@keyframes modalPop {
		from {
			opacity: 0;
			transform: scale(0.95);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}
</style>
