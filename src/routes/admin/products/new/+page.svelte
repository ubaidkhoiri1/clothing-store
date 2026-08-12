<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form } = $props<{ form: ActionData }>();

	let isSubmitting = $state(false);

	// Form field state
	let title = $state('');
	let slug = $state('');
	let subtitle = $state('');
	let description = $state('');
	let category = $state('men');
	let basePrice = $state<number | ''>(55);
	let compareAtPrice = $state<number | ''>('');
	let detailsText = $state('100% Organic Combed Cotton (280 GSM)\nRelaxed, dropped shoulder silhouette\nEthically milled in Portugal');
	let careText = $state('Machine wash cold with like colors\nDo not bleach or tumble dry\nDry flat in shade');
	let imagesText = $state('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop\nhttps://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop');
	let tagsText = $state('minimalist, cotton, luxury, essentials');
	let featured = $state(false);
	let isNewArrival = $state(true);

	// Variants state
	interface FormVariant {
		size: string;
		color: string;
		colorHex: string;
		stock: number;
		sku: string;
	}

	let variants = $state<FormVariant[]>([
		{ size: 'S', color: 'Onyx Black', colorHex: '#18181b', stock: 10, sku: '' },
		{ size: 'M', color: 'Onyx Black', colorHex: '#18181b', stock: 15, sku: '' },
		{ size: 'L', color: 'Onyx Black', colorHex: '#18181b', stock: 12, sku: '' },
		{ size: 'XL', color: 'Onyx Black', colorHex: '#18181b', stock: 6, sku: '' }
	]);

	// Auto-generate slug from title
	function handleTitleChange(val: string) {
		title = val;
		if (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, -1)) {
			slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
		}
	}

	function addVariant() {
		variants.push({
			size: 'M',
			color: 'Onyx Black',
			colorHex: '#18181b',
			stock: 10,
			sku: ''
		});
	}

	function removeVariant(index: number) {
		if (variants.length > 1) {
			variants.splice(index, 1);
		}
	}

	function populateStandardSizes(colorName: string, colorHex: string) {
		variants = [
			{ size: 'XS', color: colorName, colorHex, stock: 8, sku: '' },
			{ size: 'S', color: colorName, colorHex, stock: 12, sku: '' },
			{ size: 'M', color: colorName, colorHex, stock: 18, sku: '' },
			{ size: 'L', color: colorName, colorHex, stock: 14, sku: '' },
			{ size: 'XL', color: colorName, colorHex, stock: 6, sku: '' }
		];
	}

	// Parsed image previews
	let imagePreviews = $derived(
		imagesText
			.split('\n')
			.map((url) => url.trim())
			.filter((url) => url.startsWith('http') || url.startsWith('/'))
	);
</script>

<svelte:head>
	<title>Add New Garment | ATELIER STUDIO Admin</title>
</svelte:head>

<div class="admin-create-page">
	<div class="container container-sm">
		<!-- Navigation Back -->
		<div class="back-nav">
			<a href="/admin/products" class="back-link">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<line x1="19" y1="12" x2="5" y2="12"></line>
					<polyline points="12 19 5 12 12 5"></polyline>
				</svg>
				<span>Back to Garment Catalog</span>
			</a>
		</div>

		<!-- Header -->
		<div class="form-header">
			<span class="header-badge">NEW CATALOG ENTRY</span>
			<h1 class="page-title">Add New Garment</h1>
			<p class="page-desc">Create a new garment entry, configure textile details, and setup size/color inventory variants.</p>
		</div>

		<!-- Error Alert -->
		{#if form?.error}
			<div class="error-banner" role="alert">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="12" cy="12" r="10"></circle>
					<line x1="12" y1="8" x2="12" y2="12"></line>
					<line x1="12" y1="16" x2="12.01" y2="16"></line>
				</svg>
				<span>{form.error}</span>
			</div>
		{/if}

		<!-- Product Form -->
		<form
			method="POST"
			class="product-form"
			use:enhance={() => {
				isSubmitting = true;
				return async ({ update }) => {
					isSubmitting = false;
					await update();
				};
			}}
		>
			<input type="hidden" name="variantsJson" value={JSON.stringify(variants)} />

			<!-- Section 1: Basic Information -->
			<div class="form-card">
				<h2 class="card-title">1. Essential Information</h2>

				<div class="form-group">
					<label for="title" class="form-label">Garment Title <span class="required">*</span></label>
					<input
						type="text"
						id="title"
						name="title"
						value={title}
						oninput={(e) => handleTitleChange(e.currentTarget.value)}
						placeholder="e.g. Italian Wool Double-Breasted Blazer"
						required
						class="form-input"
					/>
				</div>

				<div class="form-row two-cols">
					<div class="form-group">
						<label for="slug" class="form-label">URL Slug <span class="required">*</span></label>
						<div class="slug-input-wrapper">
							<span class="slug-prefix">/products/</span>
							<input
								type="text"
								id="slug"
								name="slug"
								bind:value={slug}
								placeholder="italian-wool-double-breasted-blazer"
								required
								class="form-input slug-field"
							/>
						</div>
					</div>

					<div class="form-group">
						<label for="category" class="form-label">Category <span class="required">*</span></label>
						<select id="category" name="category" bind:value={category} class="form-input">
							<option value="men">Men's Collection</option>
							<option value="women">Women's Collection</option>
							<option value="outerwear">Outerwear & Coats</option>
							<option value="accessories">Accessories & Leather</option>
							<option value="unisex">Unisex / Essential</option>
						</select>
					</div>
				</div>

				<div class="form-group">
					<label for="subtitle" class="form-label">Subtitle / Textile Subheading</label>
					<input
						type="text"
						id="subtitle"
						name="subtitle"
						bind:value={subtitle}
						placeholder="e.g. 100% Virgin Italian Wool (380 GSM)"
						class="form-input"
					/>
				</div>

				<div class="form-group">
					<label for="description" class="form-label">Editorial Description</label>
					<textarea
						id="description"
						name="description"
						bind:value={description}
						rows="3"
						placeholder="Describe the silhouette, drape, fabric origins, and styling notes..."
						class="form-input"
					></textarea>
				</div>
			</div>

			<!-- Section 2: Pricing & Highlighting -->
			<div class="form-card">
				<h2 class="card-title">2. Pricing & Visibility</h2>

				<div class="form-row two-cols">
					<div class="form-group">
						<label for="basePrice" class="form-label">Base Price ($ USD) <span class="required">*</span></label>
						<div class="price-input-wrapper">
							<span class="currency-prefix">$</span>
							<input
								type="number"
								id="basePrice"
								name="basePrice"
								bind:value={basePrice}
								min="1"
								step="1"
								required
								class="form-input price-field"
							/>
						</div>
					</div>

					<div class="form-group">
						<label for="compareAtPrice" class="form-label">Compare At Price ($ USD, optional discount strike)</label>
						<div class="price-input-wrapper">
							<span class="currency-prefix">$</span>
							<input
								type="number"
								id="compareAtPrice"
								name="compareAtPrice"
								bind:value={compareAtPrice}
								min="1"
								step="1"
								placeholder="e.g. 75"
								class="form-input price-field"
							/>
						</div>
					</div>
				</div>

				<div class="checkboxes-group">
					<label class="checkbox-label">
						<input type="checkbox" name="featured" bind:checked={featured} />
						<span>Show in <strong>Featured Showcase</strong> on Homepage</span>
					</label>

					<label class="checkbox-label">
						<input type="checkbox" name="isNewArrival" bind:checked={isNewArrival} />
						<span>Mark as <strong>New Arrival</strong> Capsule</span>
					</label>
				</div>
			</div>

			<!-- Section 3: Textile Specifications & Care Instructions -->
			<div class="form-card">
				<h2 class="card-title">3. Specifications & Care</h2>

				<div class="form-group">
					<label for="detailsText" class="form-label">Garment Details & Origin (one bullet point per line)</label>
					<textarea
						id="detailsText"
						name="detailsText"
						bind:value={detailsText}
						rows="4"
						placeholder="100% Combed Cotton&#10;Relaxed drape silhouette&#10;Ethically milled in Portugal"
						class="form-input"
					></textarea>
				</div>

				<div class="form-group">
					<label for="careText" class="form-label">Care Instructions (one instruction per line)</label>
					<textarea
						id="careText"
						name="careText"
						bind:value={careText}
						rows="3"
						placeholder="Machine wash cold with like colors&#10;Do not bleach or tumble dry&#10;Dry flat in shade"
						class="form-input"
					></textarea>
				</div>

				<div class="form-group">
					<label for="tagsText" class="form-label">Search Tags (comma separated)</label>
					<input
						type="text"
						id="tagsText"
						name="tagsText"
						bind:value={tagsText}
						placeholder="cotton, jacket, winter, luxury"
						class="form-input"
					/>
				</div>
			</div>

			<!-- Section 4: Imagery -->
			<div class="form-card">
				<h2 class="card-title">4. Product Imagery</h2>
				<p class="card-desc">Enter image URLs (one per line). High-resolution editorial photography is recommended.</p>

				<div class="form-group">
					<textarea
						name="imagesText"
						bind:value={imagesText}
						rows="4"
						placeholder="https://images.unsplash.com/..."
						class="form-input"
					></textarea>
				</div>

				<!-- Live Image Gallery Preview -->
				{#if imagePreviews.length > 0}
					<div class="image-previews-container">
						<span class="preview-label">Live Preview ({imagePreviews.length} photos):</span>
						<div class="previews-grid">
							{#each imagePreviews as imgUrl, idx}
								<div class="preview-thumb">
									<img src={imgUrl} alt="Preview {idx + 1}" />
									<span class="thumb-badge">{idx === 0 ? 'Primary' : `#${idx + 1}`}</span>
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</div>

			<!-- Section 5: Sizes, Colors & Inventory Stock -->
			<div class="form-card">
				<div class="variants-header">
					<div>
						<h2 class="card-title">5. Inventory Variants (Size & Color)</h2>
						<p class="card-desc">Every purchasable SKU has its own stock tracked in SQLite.</p>
					</div>

					<div class="presets-btn-group">
						<button
							type="button"
							class="btn btn-outline btn-xs"
							onclick={() => populateStandardSizes('Onyx Black', '#18181b')}
						>
							+ Preset Black (XS-XL)
						</button>
						<button
							type="button"
							class="btn btn-outline btn-xs"
							onclick={() => populateStandardSizes('Chalk White', '#f4f4f5')}
						>
							+ Preset White (XS-XL)
						</button>
					</div>
				</div>

				<div class="variants-table-wrapper">
					<table class="variants-table">
						<thead>
							<tr>
								<th>Size</th>
								<th>Color Name</th>
								<th>Color Swatch</th>
								<th>Inventory Stock</th>
								<th>Custom SKU</th>
								<th class="text-right">Action</th>
							</tr>
						</thead>
						<tbody>
							{#each variants as variant, i}
								<tr>
									<td>
										<select bind:value={variant.size} class="form-input variant-input size-select">
											<option value="XS">XS</option>
											<option value="S">S</option>
											<option value="M">M</option>
											<option value="L">L</option>
											<option value="XL">XL</option>
											<option value="XXL">XXL</option>
											<option value="ONE_SIZE">ONE SIZE</option>
										</select>
									</td>
									<td>
										<input
											type="text"
											bind:value={variant.color}
											placeholder="e.g. Onyx Black"
											class="form-input variant-input"
										/>
									</td>
									<td>
										<div class="color-picker-cell">
											<input
												type="color"
												bind:value={variant.colorHex}
												class="color-swatch-input"
											/>
											<span class="color-hex-text">{variant.colorHex}</span>
										</div>
									</td>
									<td>
										<input
											type="number"
											bind:value={variant.stock}
											min="0"
											placeholder="Qty"
											class="form-input variant-input stock-field"
										/>
									</td>
									<td>
										<input
											type="text"
											bind:value={variant.sku}
											placeholder="Auto / Custom"
											class="form-input variant-input sku-field"
										/>
									</td>
									<td class="text-right">
										<button
											type="button"
											class="remove-variant-btn"
											onclick={() => removeVariant(i)}
											disabled={variants.length <= 1}
											title="Remove variant"
										>
											✕
										</button>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<button type="button" class="btn btn-outline btn-sm add-variant-btn" onclick={addVariant}>
					+ Add Another Variant
				</button>
			</div>

			<!-- Form Submit Actions -->
			<div class="form-actions-bar">
				<a href="/admin/products" class="btn btn-outline">Cancel</a>
				<button type="submit" class="btn btn-primary submit-btn" disabled={isSubmitting}>
					{#if isSubmitting}
						<span>Saving to SQLite...</span>
					{:else}
						<span>Publish Garment to Catalog</span>
					{/if}
				</button>
			</div>
		</form>
	</div>
</div>

<style>
	.admin-create-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 4.5rem);
	}

	.container-sm {
		max-width: 860px;
	}

	.back-nav {
		margin-bottom: 1.5rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		transition: color var(--duration-fast) ease;
	}

	.back-link:hover {
		color: var(--text-primary);
	}

	.form-header {
		margin-bottom: 2.5rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.75rem;
	}

	.header-badge {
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
		letter-spacing: -0.02em;
		color: var(--text-primary);
		margin-bottom: 0.5rem;
	}

	.page-desc {
		font-size: 0.9375rem;
		color: var(--text-secondary);
	}

	.error-banner {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		background: #fef2f2;
		border: 1px solid #fecaca;
		color: #b91c1c;
		padding: 1rem 1.25rem;
		border-radius: var(--radius-md);
		margin-bottom: 2rem;
		font-size: 0.875rem;
		font-weight: 500;
	}

	.product-form {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.form-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 2rem;
		box-shadow: var(--shadow-sm);
	}

	.card-title {
		font-size: 1.125rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.card-desc {
		font-size: 0.825rem;
		color: var(--text-muted);
		margin-bottom: 1.25rem;
	}

	.form-group {
		margin-bottom: 1.25rem;
	}

	.form-group:last-child {
		margin-bottom: 0;
	}

	.form-label {
		display: block;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 0.375rem;
	}

	.required {
		color: #dc2626;
	}

	.form-row {
		display: grid;
		gap: 1.25rem;
	}

	.two-cols {
		grid-template-columns: 1fr;
	}

	@media (min-width: 640px) {
		.two-cols {
			grid-template-columns: 1fr 1fr;
		}
	}

	.slug-input-wrapper {
		display: flex;
		align-items: center;
		background: var(--bg-subtle);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.slug-prefix {
		padding: 0 0.75rem;
		font-size: 0.8125rem;
		color: var(--text-muted);
		font-family: monospace;
	}

	.slug-field {
		border: none;
		border-left: 1px solid var(--border-subtle);
		border-radius: 0;
		background: #ffffff;
	}

	.price-input-wrapper {
		display: flex;
		align-items: center;
		position: relative;
	}

	.currency-prefix {
		position: absolute;
		left: 0.875rem;
		font-weight: 600;
		color: var(--text-muted);
	}

	.price-field {
		padding-left: 2rem;
	}

	.checkboxes-group {
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		margin-top: 1.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle);
	}

	.checkbox-label {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		font-size: 0.875rem;
		color: var(--text-secondary);
		cursor: pointer;
	}

	.checkbox-label input {
		width: 1.125rem;
		height: 1.125rem;
		cursor: pointer;
		accent-color: var(--bg-dark);
	}

	/* Image Previews */
	.image-previews-container {
		margin-top: 1.25rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle);
	}

	.preview-label {
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-muted);
		margin-bottom: 0.75rem;
		display: block;
	}

	.previews-grid {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.preview-thumb {
		position: relative;
		width: 5.5rem;
		height: 7rem;
		border-radius: var(--radius-md);
		overflow: hidden;
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
	}

	.preview-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.thumb-badge {
		position: absolute;
		bottom: 4px;
		left: 4px;
		background: rgba(24, 24, 27, 0.85);
		color: #ffffff;
		font-size: 0.625rem;
		font-weight: 600;
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
	}

	/* Variants */
	.variants-header {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1.25rem;
	}

	@media (min-width: 640px) {
		.variants-header {
			flex-direction: row;
			align-items: flex-start;
			justify-content: space-between;
		}
	}

	.presets-btn-group {
		display: flex;
		gap: 0.375rem;
		flex-wrap: wrap;
	}

	.btn-xs {
		font-size: 0.75rem;
		padding: 0.25rem 0.5rem;
	}

	.variants-table-wrapper {
		overflow-x: auto;
		margin-bottom: 1.25rem;
	}

	.variants-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.8125rem;
	}

	.variants-table th {
		font-size: 0.6875rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		padding: 0.5rem 0.5rem 0.75rem;
		border-bottom: 1px solid var(--border-subtle);
		text-align: left;
	}

	.variants-table td {
		padding: 0.5rem;
		vertical-align: middle;
	}

	.variant-input {
		padding: 0.4rem 0.625rem;
		font-size: 0.8125rem;
	}

	.size-select {
		min-width: 80px;
	}

	.stock-field {
		min-width: 70px;
	}

	.sku-field {
		min-width: 110px;
	}

	.color-picker-cell {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.color-swatch-input {
		width: 1.75rem;
		height: 1.75rem;
		padding: 0;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		cursor: pointer;
		background: transparent;
	}

	.color-hex-text {
		font-size: 0.75rem;
		font-family: monospace;
		color: var(--text-muted);
	}

	.remove-variant-btn {
		width: 1.75rem;
		height: 1.75rem;
		border-radius: var(--radius-full);
		border: none;
		background: transparent;
		color: var(--text-muted);
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 0.875rem;
		transition: all var(--duration-fast) ease;
	}

	.remove-variant-btn:hover:not(:disabled) {
		background: #fef2f2;
		color: #dc2626;
	}

	.remove-variant-btn:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.add-variant-btn {
		width: 100%;
		border-style: dashed;
	}

	/* Bottom Actions Bar */
	.form-actions-bar {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 1rem;
		padding-top: 1rem;
	}

	.submit-btn {
		min-width: 220px;
		height: 3rem;
		font-size: 0.9375rem;
	}
</style>
