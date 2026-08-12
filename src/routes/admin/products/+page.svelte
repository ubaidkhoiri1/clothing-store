<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';
	import type { Product, ProductVariant } from '$lib/types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');
	let selectedCategory = $state('all');

	let filteredProducts = $derived(
		(data.products as Product[]).filter((p: Product) => {
			const matchesSearch =
				searchQuery.trim() === '' ||
				p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
				p.slug.toLowerCase().includes(searchQuery.toLowerCase());

			const matchesCategory =
				selectedCategory === 'all' || p.category === selectedCategory;

			return matchesSearch && matchesCategory;
		})
	);

	function getTotalStock(variants: ProductVariant[]): number {
		return variants.reduce((sum: number, v: ProductVariant) => sum + v.stock, 0);
	}
</script>

<svelte:head>
	<title>Admin: Garment Catalog | ATELIER STUDIO</title>
</svelte:head>

<div class="admin-page">
	<div class="container">
		<!-- Top Bar -->
		<header class="admin-header">
			<div class="header-titles">
				<div class="admin-badge">ADMINISTRATION</div>
				<h1 class="page-title">Garment Catalog</h1>
				<p class="page-subtitle">
					Manage products, inventory variants, pricing, and catalog presentation in SQLite.
				</p>
			</div>

			<a href="/admin/products/new" class="btn btn-primary add-product-btn">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<line x1="12" y1="5" x2="12" y2="19"></line>
					<line x1="5" y1="12" x2="19" y2="12"></line>
				</svg>
				<span>Add New Garment</span>
			</a>
		</header>

		<!-- Filters & Stats Bar -->
		<div class="controls-bar">
			<div class="search-box">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
				<input
					type="text"
					placeholder="Search by garment title or slug..."
					bind:value={searchQuery}
					class="search-input"
				/>
			</div>

			<div class="category-tabs">
				{#each ['all', 'men', 'women', 'outerwear', 'accessories'] as cat}
					<button
						class="cat-tab"
						class:active={selectedCategory === cat}
						onclick={() => (selectedCategory = cat)}
					>
						{cat.toUpperCase()}
					</button>
				{/each}
			</div>
		</div>

		<!-- Products Table -->
		<div class="table-container">
			{#if filteredProducts.length === 0}
				<div class="empty-state">
					<p class="empty-title">No garments match your filter</p>
					<p class="empty-desc">Try clearing your search query or add a new garment to the catalog.</p>
					<a href="/admin/products/new" class="btn btn-outline btn-sm">Create First Product</a>
				</div>
			{:else}
				<table class="products-table">
					<thead>
						<tr>
							<th>Garment</th>
							<th>Category</th>
							<th>Base Price</th>
							<th>Variants & Stock</th>
							<th>Status</th>
							<th class="text-right">Actions</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredProducts as product (product.id)}
							{@const totalStock = getTotalStock(product.variants)}
							<tr>
								<!-- Product Info & Image -->
								<td>
									<div class="product-cell">
										<div class="img-wrapper">
											{#if product.images[0]}
												<img src={product.images[0]} alt={product.title} loading="lazy" />
											{:else}
												<div class="no-img">No Img</div>
											{/if}
										</div>
										<div class="product-meta">
											<a href="/products/{product.slug}" class="product-title-link" target="_blank" title="Preview in storefront">
												{product.title}
												<span class="external-icon">↗</span>
											</a>
											<span class="product-slug">/{product.slug}</span>
										</div>
									</div>
								</td>

								<!-- Category -->
								<td>
									<span class="category-pill">{product.category}</span>
								</td>

								<!-- Price -->
								<td>
									<div class="price-cell">
										<span class="base-price">${product.basePrice}</span>
										{#if product.compareAtPrice}
											<span class="compare-price">${product.compareAtPrice}</span>
										{/if}
									</div>
								</td>

								<!-- Variants & Stock -->
								<td>
									<div class="variants-summary">
										<span class="variant-count">{product.variants.length} variants</span>
										<span class="stock-badge" class:out-of-stock={totalStock === 0}>
											{totalStock} in stock
										</span>
									</div>
									<div class="variant-chips">
										{#each product.variants.slice(0, 4) as v}
											<span class="size-chip" title="{v.color} - {v.size} ({v.stock} pcs)">
												{v.size}: {v.stock}
											</span>
										{/each}
										{#if product.variants.length > 4}
											<span class="more-chip">+{product.variants.length - 4}</span>
										{/if}
									</div>
								</td>

								<!-- Badges -->
								<td>
									<div class="badges-stack">
										{#if product.featured}
											<span class="badge featured-badge">Featured</span>
										{/if}
										{#if product.isNewArrival}
											<span class="badge arrival-badge">New</span>
										{/if}
										{#if !product.featured && !product.isNewArrival}
											<span class="badge standard-badge">Standard</span>
										{/if}
									</div>
								</td>

								<!-- Actions -->
								<td class="text-right">
									<div class="actions-group">
										<a href="/admin/products/{product.id}/edit" class="action-link edit-link" title="Edit Garment">
											Edit
										</a>
										<a href="/products/{product.slug}" class="action-link" target="_blank" title="View Storefront">
											View ↗
										</a>
										<form
											method="POST"
											action="?/delete"
											use:enhance={({ cancel }) => {
												const confirmed = confirm(`Are you sure you want to delete "${product.title}"? This cannot be undone.`);
												if (!confirmed) cancel();
											}}
										>
											<input type="hidden" name="id" value={product.id} />
											<button type="submit" class="action-delete-btn" title="Delete garment">
												Delete
											</button>
										</form>
									</div>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			{/if}
		</div>
	</div>
</div>

<style>
	.admin-page {
		padding: 3rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 4.5rem);
	}

	.admin-header {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-bottom: 2.5rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 2rem;
	}

	@media (min-width: 768px) {
		.admin-header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}
	}

	.admin-badge {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		color: var(--text-muted);
		margin-bottom: 0.5rem;
	}

	.page-title {
		font-family: var(--font-serif);
		font-size: 2.5rem;
		font-weight: 400;
		letter-spacing: -0.02em;
		color: var(--text-primary);
		margin-bottom: 0.5rem;
	}

	.page-subtitle {
		font-size: 0.9375rem;
		color: var(--text-secondary);
		max-width: 550px;
	}

	.add-product-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		white-space: nowrap;
		height: 2.75rem;
		padding: 0 1.25rem;
	}

	/* Controls */
	.controls-bar {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	@media (min-width: 860px) {
		.controls-bar {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		padding: 0.625rem 1rem;
		width: 100%;
		max-width: 380px;
		color: var(--text-muted);
	}

	.search-input {
		border: none;
		outline: none;
		font-size: 0.875rem;
		width: 100%;
		background: transparent;
		color: var(--text-primary);
	}

	.category-tabs {
		display: flex;
		gap: 0.375rem;
		flex-wrap: wrap;
	}

	.cat-tab {
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.05em;
		padding: 0.5rem 0.875rem;
		border-radius: var(--radius-full);
		border: 1px solid var(--border-subtle);
		background: var(--bg-surface);
		color: var(--text-secondary);
		cursor: pointer;
		transition: all var(--duration-fast) ease;
	}

	.cat-tab:hover {
		border-color: var(--border-default);
		color: var(--text-primary);
	}

	.cat-tab.active {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	/* Table */
	.table-container {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow-x: auto;
		box-shadow: var(--shadow-sm);
	}

	.products-table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.875rem;
	}

	.products-table th {
		padding: 1rem 1.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.products-table td {
		padding: 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.products-table tr:last-child td {
		border-bottom: none;
	}

	.products-table tr:hover td {
		background: #fafaf9;
	}

	.text-right {
		text-align: right;
	}

	/* Cells */
	.product-cell {
		display: flex;
		align-items: center;
		gap: 1rem;
		min-width: 260px;
	}

	.img-wrapper {
		width: 3.25rem;
		height: 4.25rem;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--bg-subtle);
		flex-shrink: 0;
	}

	.img-wrapper img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.no-img {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.65rem;
		color: var(--text-muted);
	}

	.product-meta {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.product-title-link {
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
	}

	.product-title-link:hover {
		text-decoration: underline;
	}

	.external-icon {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.product-slug {
		font-size: 0.75rem;
		font-family: monospace;
		color: var(--text-muted);
	}

	.category-pill {
		display: inline-block;
		text-transform: capitalize;
		font-size: 0.75rem;
		font-weight: 500;
		padding: 0.25rem 0.625rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
	}

	.price-cell {
		display: flex;
		align-items: baseline;
		gap: 0.5rem;
	}

	.base-price {
		font-weight: 600;
		color: var(--text-primary);
	}

	.compare-price {
		font-size: 0.8rem;
		text-decoration: line-through;
		color: var(--text-muted);
	}

	.variants-summary {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.375rem;
	}

	.variant-count {
		font-weight: 500;
		color: var(--text-primary);
	}

	.stock-badge {
		font-size: 0.7rem;
		font-weight: 600;
		padding: 0.125rem 0.5rem;
		border-radius: var(--radius-full);
		background: #ecfdf5;
		color: #047857;
	}

	.stock-badge.out-of-stock {
		background: #fef2f2;
		color: #b91c1c;
	}

	.variant-chips {
		display: flex;
		gap: 0.25rem;
		flex-wrap: wrap;
	}

	.size-chip {
		font-size: 0.6875rem;
		background: var(--bg-subtle);
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
		color: var(--text-secondary);
	}

	.more-chip {
		font-size: 0.6875rem;
		color: var(--text-muted);
	}

	.badges-stack {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		align-items: flex-start;
	}

	.badge {
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		padding: 0.125rem 0.5rem;
		border-radius: var(--radius-full);
	}

	.featured-badge {
		background: #fef3c7;
		color: #92400e;
	}

	.arrival-badge {
		background: #eff6ff;
		color: #1d4ed8;
	}

	.standard-badge {
		background: var(--bg-subtle);
		color: var(--text-muted);
	}

	.actions-group {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
	}

	.action-link {
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		padding: 0.25rem 0.5rem;
		border-radius: var(--radius-sm);
	}

	.action-link:hover {
		color: var(--text-primary);
		background: var(--bg-subtle);
	}

	.action-delete-btn {
		font-size: 0.8125rem;
		font-weight: 500;
		color: #dc2626;
		background: transparent;
		border: none;
		cursor: pointer;
		padding: 0.25rem 0.5rem;
		border-radius: var(--radius-sm);
		transition: background var(--duration-fast) ease;
	}

	.action-delete-btn:hover {
		background: #fef2f2;
	}

	.empty-state {
		padding: 4rem 2rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.empty-title {
		font-weight: 600;
		font-size: 1.125rem;
		color: var(--text-primary);
	}

	.empty-desc {
		font-size: 0.875rem;
		color: var(--text-muted);
		margin-bottom: 0.5rem;
	}
</style>
