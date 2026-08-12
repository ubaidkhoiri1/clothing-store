<script lang="ts">
	import type { PageData } from './$types';
	import ProductFilters from '$lib/components/product/ProductFilters.svelte';
	import ProductGrid from '$lib/components/product/ProductGrid.svelte';

	let { data }: { data: PageData } = $props();

	const pageHeading = $derived(() => {
		if (data.filters.search) {
			return `Search results for "${data.filters.search}"`;
		}
		if (data.filters.category && data.filters.category !== 'all') {
			const map: Record<string, string> = {
				men: "Men's Collection",
				women: "Women's Collection",
				outerwear: "Outerwear & Jackets",
				accessories: "Leather Goods & Accessories"
			};
			return map[data.filters.category] || 'Garments';
		}
		return 'The Complete Collection';
	});
</script>

<svelte:head>
	<title>{pageHeading()} — ATELIER STUDIO</title>
	<meta
		name="description"
		content="Explore our complete line of timeless apparel, heavyweight cotton basics, tailored outerwear, and minimalist essentials."
	/>
</svelte:head>

<div class="catalog-page">
	<div class="container">
		<!-- Page Header -->
		<header class="catalog-header">
			<span class="catalog-eyebrow">CATALOG DIRECTORY</span>
			<h1 class="catalog-title">{pageHeading()}</h1>
			<p class="catalog-desc">
				Precision garments constructed with heavyweight organic fibers, structured silhouettes, and uncompromised craftsmanship.
			</p>
		</header>

		<!-- Filters & Sort -->
		<ProductFilters totalResults={data.totalCount} />

		<!-- Product Grid -->
		<div class="catalog-grid-wrapper">
			<ProductGrid products={data.products} />
		</div>
	</div>
</div>

<style>
	.catalog-page {
		padding: 3rem 0 6rem;
	}

	.catalog-header {
		margin-bottom: 2.5rem;
		text-align: center;
		max-width: 680px;
		margin-left: auto;
		margin-right: auto;
	}

	.catalog-eyebrow {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.15em;
		color: var(--text-muted);
		display: block;
		margin-bottom: 0.5rem;
	}

	.catalog-title {
		font-family: var(--font-serif);
		font-size: clamp(2.25rem, 4vw, 3.25rem);
		font-weight: 400;
		line-height: 1.15;
		color: var(--text-primary);
		margin-bottom: 0.75rem;
	}

	.catalog-desc {
		font-size: 0.95rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.catalog-grid-wrapper {
		margin-top: 1.5rem;
	}
</style>
