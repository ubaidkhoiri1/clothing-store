<script lang="ts">
	import type { Product } from '$lib/types';

	interface Props {
		product: Product;
	}

	let { product }: Props = $props();

	// Distinct colors available
	const uniqueColors = $derived(
		Array.from(new Set(product.variants.map((v) => v.colorHex)))
	);

	// In-stock sizes
	const availableSizes = $derived(
		Array.from(new Set(product.variants.filter((v) => v.stock > 0).map((v) => v.size)))
	);

	const isSoldOut = $derived(product.variants.every((v) => v.stock <= 0));
	const hasDiscount = $derived(
		product.compareAtPrice && product.compareAtPrice > product.basePrice
	);
</script>

<article class="product-card">
	<a href="/products/{product.slug}" class="product-image-link" aria-label={product.title}>
		<div class="image-wrapper">
			<img
				src={product.images[0]}
				alt={product.title}
				loading="lazy"
				class="primary-image"
			/>
			{#if product.images[1]}
				<img
					src={product.images[1]}
					alt="{product.title} alternate view"
					loading="lazy"
					class="secondary-image"
				/>
			{/if}

			<!-- Badges -->
			<div class="badge-container">
				{#if isSoldOut}
					<span class="badge badge-dark">Sold Out</span>
				{:else if product.isNewArrival}
					<span class="badge badge-subtle">New Season</span>
				{:else if hasDiscount}
					<span class="badge badge-warning">Sale</span>
				{/if}
			</div>

			<!-- Quick size peek overlay -->
			{#if !isSoldOut && availableSizes.length > 0}
				<div class="size-overlay">
					<span class="size-label">Quick sizes:</span>
					<div class="size-tags">
						{#each availableSizes as size}
							<span class="size-tag">{size}</span>
						{/each}
					</div>
				</div>
			{/if}
		</div>
	</a>

	<div class="product-details">
		<!-- Color swatches -->
		{#if uniqueColors.length > 1}
			<div class="color-swatches" aria-label="Available colors">
				{#each uniqueColors as hex}
					<span class="color-dot" style="background-color: {hex};"></span>
				{/each}
			</div>
		{/if}

		<h3 class="product-title">
			<a href="/products/{product.slug}">{product.title}</a>
		</h3>

		<p class="product-subtitle">{product.subtitle}</p>

		<div class="product-price-row">
			<span class="product-price">${product.basePrice}</span>
			{#if product.compareAtPrice}
				<span class="compare-price">${product.compareAtPrice}</span>
			{/if}
		</div>
	</div>
</article>

<style>
	.product-card {
		display: flex;
		flex-direction: column;
		position: relative;
	}

	.product-image-link {
		position: relative;
		overflow: hidden;
		background-color: var(--bg-muted);
		border-radius: var(--radius-sm);
		display: block;
		aspect-ratio: 3 / 4;
	}

	.image-wrapper {
		position: relative;
		width: 100%;
		height: 100%;
	}

	.primary-image,
	.secondary-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		transition: opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.secondary-image {
		position: absolute;
		top: 0;
		left: 0;
		opacity: 0;
	}

	.product-card:hover .primary-image {
		transform: scale(1.03);
	}

	.product-card:hover .secondary-image {
		opacity: 1;
		transform: scale(1.03);
	}

	.badge-container {
		position: absolute;
		top: 0.75rem;
		left: 0.75rem;
		z-index: 2;
	}

	.size-overlay {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		background: rgba(24, 24, 27, 0.85);
		backdrop-filter: blur(4px);
		padding: 0.625rem 0.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		color: #ffffff;
		font-size: 0.75rem;
		opacity: 0;
		transform: translateY(100%);
		transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
		z-index: 3;
	}

	.product-card:hover .size-overlay {
		opacity: 1;
		transform: translateY(0);
	}

	.size-label {
		color: var(--text-light);
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.size-tags {
		display: flex;
		gap: 0.375rem;
	}

	.size-tag {
		background: rgba(255, 255, 255, 0.2);
		padding: 0.125rem 0.375rem;
		border-radius: 2px;
		font-size: 0.675rem;
		font-weight: 600;
	}

	.product-details {
		padding-top: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.color-swatches {
		display: flex;
		gap: 0.375rem;
		margin-bottom: 0.25rem;
	}

	.color-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		border: 1px solid rgba(0, 0, 0, 0.15);
	}

	.product-title {
		font-size: 0.95rem;
		font-weight: 600;
		color: var(--text-primary);
		line-height: 1.35;
	}

	.product-title a:hover {
		color: var(--text-secondary);
	}

	.product-subtitle {
		font-size: 0.8rem;
		color: var(--text-muted);
		line-height: 1.4;
	}

	.product-price-row {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
		margin-top: 0.25rem;
	}

	.product-price {
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.compare-price {
		font-size: 0.85rem;
		color: var(--text-muted);
		text-decoration: line-through;
	}
</style>
