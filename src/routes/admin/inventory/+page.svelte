<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');
	let filterMode = $state<'all' | 'low' | 'out'>('all');

	let filteredVariants = $derived(
		data.variants.filter((v) => {
			const matchesSearch =
				searchQuery.trim() === '' ||
				v.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
				v.productTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
				v.color.toLowerCase().includes(searchQuery.toLowerCase()) ||
				v.size.toLowerCase().includes(searchQuery.toLowerCase());

			if (!matchesSearch) return false;

			if (filterMode === 'low') {
				return v.stock > 0 && v.stock <= 5;
			}
			if (filterMode === 'out') {
				return v.stock === 0;
			}
			return true;
		})
	);
</script>

<svelte:head>
	<title>Inventory Management | ATELIER STUDIO Admin</title>
</svelte:head>

<div class="admin-inventory-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<div>
				<span class="header-pre">SKU & WAREHOUSE CONTROL</span>
				<h1 class="page-title">Inventory Matrix</h1>
				<p class="page-desc">Track and adjust stock levels per variant SKU across all catalog garments.</p>
			</div>

			<div class="header-summary-chips">
				<div class="summary-chip">
					<span class="chip-val">{data.stats.totalStockUnits}</span>
					<span class="chip-lbl">Total Units</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">{data.stats.totalVariants}</span>
					<span class="chip-lbl">Active SKUs</span>
				</div>
				<div class="summary-chip warning" class:has-alert={data.stats.lowStockVariants > 0}>
					<span class="chip-val">{data.stats.lowStockVariants}</span>
					<span class="chip-lbl">Low Stock</span>
				</div>
				<div class="summary-chip danger" class:has-alert={data.stats.outOfStockVariants > 0}>
					<span class="chip-val">{data.stats.outOfStockVariants}</span>
					<span class="chip-lbl">Out of Stock</span>
				</div>
			</div>
		</header>

		<!-- Controls Bar -->
		<div class="controls-bar">
			<div class="search-box">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
				<input
					type="text"
					placeholder="Search by SKU, product name, size, color..."
					bind:value={searchQuery}
					class="search-input"
				/>
			</div>

			<div class="filter-tabs">
				<button
					type="button"
					class="filter-tab"
					class:active={filterMode === 'all'}
					onclick={() => (filterMode = 'all')}
				>
					All Variants ({data.variants.length})
				</button>
				<button
					type="button"
					class="filter-tab"
					class:active={filterMode === 'low'}
					onclick={() => (filterMode = 'low')}
				>
					Low Stock ({data.stats.lowStockVariants})
				</button>
				<button
					type="button"
					class="filter-tab"
					class:active={filterMode === 'out'}
					onclick={() => (filterMode = 'out')}
				>
					Out of Stock ({data.stats.outOfStockVariants})
				</button>
			</div>
		</div>

		<!-- Inventory Table -->
		<div class="table-container">
			{#if filteredVariants.length === 0}
				<div class="empty-state">
					<p class="empty-title">No variant inventory records found</p>
					<p class="empty-desc">No SKUs match the current filter criteria.</p>
				</div>
			{:else}
				<table class="inventory-table">
					<thead>
						<tr>
							<th>SKU Code</th>
							<th>Garment</th>
							<th>Color</th>
							<th>Size</th>
							<th>Price</th>
							<th>Stock Status</th>
							<th class="text-right">Live Stock Adjustment</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredVariants as variant (variant.id)}
							<tr>
								<!-- SKU -->
								<td>
									<span class="sku-badge">{variant.sku}</span>
								</td>

								<!-- Garment -->
								<td>
									<div class="garment-cell">
										<div class="garment-thumb">
											{#if variant.image}
												<img src={variant.image} alt={variant.productTitle} />
											{/if}
										</div>
										<a href="/products/{variant.productSlug}" class="garment-title" target="_blank">
											{variant.productTitle} ↗
										</a>
									</div>
								</td>

								<!-- Color -->
								<td>
									<div class="color-cell">
										<span class="color-dot" style="background-color: {variant.colorHex};"></span>
										<span class="color-name">{variant.color}</span>
									</div>
								</td>

								<!-- Size -->
								<td>
									<span class="size-pill">{variant.size}</span>
								</td>

								<!-- Price -->
								<td>
									<span class="unit-price">${variant.basePrice}</span>
								</td>

								<!-- Status -->
								<td>
									{#if variant.stock === 0}
										<span class="stock-status out-of-stock">Out of Stock (0)</span>
									{:else if variant.stock <= 5}
										<span class="stock-status low-stock">Low ({variant.stock} left)</span>
									{:else}
										<span class="stock-status in-stock">In Stock ({variant.stock})</span>
									{/if}
								</td>

								<!-- Quick Stock Adjust Form -->
								<td class="text-right">
									<form method="POST" action="?/updateStock" use:enhance class="adjust-stock-form">
										<input type="hidden" name="variantId" value={variant.id} />
										
										<div class="stepper-controls">
											<button
												type="submit"
												name="stock"
												value={Math.max(0, variant.stock - 1)}
												class="stepper-btn minus"
												title="Decrease stock by 1"
												disabled={variant.stock <= 0}
											>
												−
											</button>

											<input
												type="number"
												name="stock"
												value={variant.stock}
												min="0"
												onchange={(e) => e.currentTarget.form?.requestSubmit()}
												class="stock-num-input"
											/>

											<button
												type="submit"
												name="stock"
												value={variant.stock + 1}
												class="stepper-btn plus"
												title="Increase stock by 1"
											>
												＋
											</button>
										</div>
									</form>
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
	.admin-inventory-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 8rem);
	}

	.page-header {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
	}

	@media (min-width: 860px) {
		.page-header {
			flex-direction: row;
			align-items: flex-end;
			justify-content: space-between;
		}
	}

	.header-pre {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		color: var(--text-muted);
		display: block;
		margin-bottom: 0.375rem;
	}

	.page-title {
		font-family: var(--font-serif);
		font-size: 2.25rem;
		font-weight: 400;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.page-desc {
		font-size: 0.9375rem;
		color: var(--text-secondary);
	}

	.header-summary-chips {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.summary-chip {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		padding: 0.5rem 0.875rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 80px;
	}

	.summary-chip.warning.has-alert {
		background: #fffbeb;
		border-color: #fef3c7;
	}

	.summary-chip.warning.has-alert .chip-val {
		color: #b45309;
	}

	.summary-chip.danger.has-alert {
		background: #fef2f2;
		border-color: #fecaca;
	}

	.summary-chip.danger.has-alert .chip-val {
		color: #b91c1c;
	}

	.chip-val {
		font-weight: 700;
		font-size: 1.125rem;
		color: var(--text-primary);
	}

	.chip-lbl {
		font-size: 0.6875rem;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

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

	.filter-tabs {
		display: flex;
		gap: 0.375rem;
		flex-wrap: wrap;
	}

	.filter-tab {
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

	.filter-tab:hover {
		border-color: var(--border-default);
		color: var(--text-primary);
	}

	.filter-tab.active {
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

	.inventory-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
		text-align: left;
	}

	.inventory-table th {
		padding: 1rem 1.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.inventory-table td {
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.inventory-table tr:last-child td {
		border-bottom: none;
	}

	.inventory-table tr:hover td {
		background: #fafaf9;
	}

	.sku-badge {
		font-family: monospace;
		font-weight: 700;
		font-size: 0.8125rem;
		color: var(--text-primary);
		background: var(--bg-subtle);
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-sm);
	}

	.garment-cell {
		display: flex;
		align-items: center;
		gap: 0.875rem;
		min-width: 220px;
	}

	.garment-thumb {
		width: 2.75rem;
		height: 3.5rem;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--bg-subtle);
		flex-shrink: 0;
	}

	.garment-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.garment-title {
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
	}

	.garment-title:hover {
		text-decoration: underline;
	}

	.color-cell {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.color-dot {
		width: 0.875rem;
		height: 0.875rem;
		border-radius: var(--radius-full);
		border: 1px solid var(--border-default);
	}

	.color-name {
		font-size: 0.8125rem;
		color: var(--text-secondary);
	}

	.size-pill {
		display: inline-block;
		font-size: 0.75rem;
		font-weight: 700;
		padding: 0.2rem 0.5rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
	}

	.unit-price {
		font-weight: 600;
		color: var(--text-primary);
	}

	.stock-status {
		font-size: 0.75rem;
		font-weight: 700;
		padding: 0.2rem 0.625rem;
		border-radius: var(--radius-full);
		display: inline-block;
	}

	.stock-status.in-stock {
		background: #ecfdf5;
		color: #047857;
	}

	.stock-status.low-stock {
		background: #fef3c7;
		color: #b45309;
	}

	.stock-status.out-of-stock {
		background: #fef2f2;
		color: #b91c1c;
	}

	.adjust-stock-form {
		display: inline-block;
	}

	.stepper-controls {
		display: inline-flex;
		align-items: center;
		background: var(--bg-surface);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.stepper-btn {
		background: var(--bg-subtle);
		border: none;
		width: 2rem;
		height: 2rem;
		font-size: 0.875rem;
		font-weight: 700;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: background var(--duration-fast) ease;
	}

	.stepper-btn:hover:not(:disabled) {
		background: var(--border-subtle);
	}

	.stepper-btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.stock-num-input {
		width: 3.5rem;
		height: 2rem;
		border: none;
		border-left: 1px solid var(--border-subtle);
		border-right: 1px solid var(--border-subtle);
		text-align: center;
		font-weight: 700;
		font-size: 0.875rem;
		background: #ffffff;
		outline: none;
	}

	.text-right {
		text-align: right;
	}

	.empty-state {
		padding: 4rem 2rem;
		text-align: center;
	}

	.empty-title {
		font-weight: 600;
		font-size: 1.125rem;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.empty-desc {
		font-size: 0.875rem;
		color: var(--text-muted);
	}
</style>
