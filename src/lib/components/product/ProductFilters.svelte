<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import type { ProductCategory, ClothingSize } from '$lib/types';

	interface Props {
		totalResults: number;
	}

	let { totalResults }: Props = $props();

	const currentCategory = $derived((page.url.searchParams.get('category') as ProductCategory) || 'all');
	const currentSort = $derived(page.url.searchParams.get('sort') || 'featured');
	const currentSize = $derived((page.url.searchParams.get('size') as ClothingSize) || '');
	const searchQuery = $derived(page.url.searchParams.get('search') || '');

	let searchInput = $state(page.url.searchParams.get('search') || '');

	const categories: { label: string; value: ProductCategory }[] = [
		{ label: 'All Garments', value: 'all' },
		{ label: 'Men', value: 'men' },
		{ label: 'Women', value: 'women' },
		{ label: 'Outerwear', value: 'outerwear' },
		{ label: 'Accessories', value: 'accessories' }
	];

	const sizes: ClothingSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

	function updateFilter(key: string, value: string) {
		const params = new URLSearchParams(page.url.searchParams);
		if (value && value !== 'all') {
			params.set(key, value);
		} else {
			params.delete(key);
		}
		goto(`/products?${params.toString()}`, { keepFocus: true, noScroll: true });
	}

	function handleSearch(e: SubmitEvent) {
		e.preventDefault();
		updateFilter('search', searchInput.trim());
	}

	function clearAll() {
		searchInput = '';
		goto('/products', { keepFocus: true });
	}
</script>

<div class="filter-bar">
	<!-- Category Quick Tabs -->
	<div class="category-tabs" role="tablist" aria-label="Garment categories">
		{#each categories as cat}
			<button
				type="button"
				class="cat-tab"
				class:active={currentCategory === cat.value}
				onclick={() => updateFilter('category', cat.value)}
				role="tab"
				aria-selected={currentCategory === cat.value}
			>
				{cat.label}
			</button>
		{/each}
	</div>

	<!-- Filter Controls Row -->
	<div class="controls-row">
		<!-- Search box -->
		<form class="search-form" onsubmit={handleSearch}>
			<svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<circle cx="11" cy="11" r="8"></circle>
				<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
			</svg>
			<input
				type="text"
				placeholder="Search garments, textiles..."
				bind:value={searchInput}
				class="form-input search-input"
			/>
			{#if searchInput}
				<button type="button" class="search-clear" onclick={() => { searchInput = ''; updateFilter('search', ''); }} aria-label="Clear search">
					✕
				</button>
			{/if}
		</form>

		<!-- Size Filter -->
		<div class="size-filter-wrap">
			<span class="filter-label">Size:</span>
			<div class="size-chip-list">
				{#each sizes as s}
					<button
						type="button"
						class="size-chip"
						class:active={currentSize === s}
						onclick={() => updateFilter('size', currentSize === s ? '' : s)}
					>
						{s}
					</button>
				{/each}
			</div>
		</div>

		<!-- Sort Select -->
		<div class="sort-select-wrap">
			<label for="sort-select" class="filter-label">Sort:</label>
			<select
				id="sort-select"
				class="form-select sort-select"
				value={currentSort}
				onchange={(e) => updateFilter('sort', e.currentTarget.value)}
			>
				<option value="featured">Featured Curations</option>
				<option value="newest">New Arrivals</option>
				<option value="price-asc">Price: Low to High</option>
				<option value="price-desc">Price: High to Low</option>
				<option value="rating">Highest Rated</option>
			</select>
		</div>
	</div>

	<!-- Active Filter Count & Reset -->
	<div class="results-meta">
		<span class="results-count">
			Showing <strong>{totalResults}</strong> {totalResults === 1 ? 'garment' : 'garments'}
		</span>
		{#if currentCategory !== 'all' || currentSize || searchQuery || currentSort !== 'featured'}
			<button type="button" class="clear-filters-btn" onclick={clearAll}>
				Reset All Filters ✕
			</button>
		{/if}
	</div>
</div>

<style>
	.filter-bar {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-bottom: 2.5rem;
	}

	.category-tabs {
		display: flex;
		gap: 0.5rem;
		overflow-x: auto;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--border-subtle);
	}

	.cat-tab {
		padding: 0.5rem 1rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-secondary);
		border-radius: var(--radius-full);
		white-space: nowrap;
		transition: all var(--duration-fast) ease;
	}

	.cat-tab:hover {
		color: var(--text-primary);
		background: var(--bg-subtle);
	}

	.cat-tab.active {
		background: var(--bg-dark);
		color: var(--text-inverse);
	}

	.controls-row {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		align-items: center;
		justify-content: space-between;
	}

	.search-form {
		position: relative;
		flex: 1;
		min-width: 240px;
		max-width: 360px;
	}

	.search-icon {
		position: absolute;
		left: 0.875rem;
		top: 50%;
		transform: translateY(-50%);
		color: var(--text-muted);
		pointer-events: none;
	}

	.search-input {
		padding-left: 2.25rem;
		padding-right: 2rem;
		font-size: 0.85rem;
		height: 40px;
	}

	.search-clear {
		position: absolute;
		right: 0.75rem;
		top: 50%;
		transform: translateY(-50%);
		font-size: 0.75rem;
		color: var(--text-muted);
		padding: 0.25rem;
	}

	.size-filter-wrap {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.filter-label {
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-secondary);
	}

	.size-chip-list {
		display: flex;
		gap: 0.25rem;
	}

	.size-chip {
		min-width: 32px;
		height: 32px;
		padding: 0 0.5rem;
		font-size: 0.75rem;
		font-weight: 600;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--bg-surface);
		transition: all var(--duration-fast) ease;
	}

	.size-chip:hover {
		border-color: var(--border-focus);
	}

	.size-chip.active {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	.sort-select-wrap {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.sort-select {
		height: 40px;
		padding: 0.375rem 0.875rem;
		font-size: 0.85rem;
		width: auto;
		min-width: 170px;
	}

	.results-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.85rem;
		color: var(--text-secondary);
		padding-top: 0.5rem;
	}

	.clear-filters-btn {
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.clear-filters-btn:hover {
		color: var(--status-danger);
	}
</style>
