<script lang="ts">
	import type { Product } from '$lib/types';
	import ProductCard from './ProductCard.svelte';

	interface Props {
		products: Product[];
		title?: string;
		subtitle?: string;
	}

	let { products, title, subtitle }: Props = $props();
</script>

<div class="product-grid-section">
	{#if title || subtitle}
		<div class="section-header">
			{#if title}
				<h2 class="section-title">{title}</h2>
			{/if}
			{#if subtitle}
				<p class="section-subtitle">{subtitle}</p>
			{/if}
		</div>
	{/if}

	{#if products.length === 0}
		<div class="empty-state">
			<div class="empty-icon">
				<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="12" cy="12" r="10"></circle>
					<line x1="8" y1="12" x2="16" y2="12"></line>
				</svg>
			</div>
			<h3 class="empty-title">No Garments Found</h3>
			<p class="empty-desc">Try resetting your filters or search term to discover our collections.</p>
			<a href="/products" class="btn btn-secondary btn-sm">Clear All Filters</a>
		</div>
	{:else}
		<div class="product-grid">
			{#each products as product (product.id)}
				<ProductCard {product} />
			{/each}
		</div>
	{/if}
</div>

<style>
	.product-grid-section {
		width: 100%;
	}

	.section-header {
		margin-bottom: 2rem;
		text-align: center;
	}

	.section-title {
		font-family: var(--font-serif);
		font-size: clamp(1.75rem, 3vw, 2.5rem);
		font-weight: 400;
		color: var(--text-primary);
		letter-spacing: -0.01em;
	}

	.section-subtitle {
		font-size: 0.925rem;
		color: var(--text-muted);
		margin-top: 0.5rem;
		max-width: 540px;
		margin-left: auto;
		margin-right: auto;
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem 1rem;
	}

	@media (min-width: 640px) {
		.product-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 2rem 1.5rem;
		}
	}

	@media (min-width: 860px) {
		.product-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 2.5rem 2rem;
		}
	}

	@media (min-width: 1140px) {
		.product-grid {
			grid-template-columns: repeat(4, 1fr);
			gap: 3rem 2rem;
		}
	}

	.empty-state {
		text-align: center;
		padding: 4rem 1.5rem;
		background: var(--bg-surface);
		border: 1px dashed var(--border-default);
		border-radius: var(--radius-md);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.empty-icon {
		color: var(--text-muted);
		margin-bottom: 0.5rem;
	}

	.empty-title {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		font-weight: 400;
		color: var(--text-primary);
	}

	.empty-desc {
		font-size: 0.9rem;
		color: var(--text-secondary);
		max-width: 400px;
		margin-bottom: 0.5rem;
	}
</style>
