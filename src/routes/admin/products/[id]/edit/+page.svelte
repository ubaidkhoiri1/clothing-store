<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let isSubmitting = $state(false);

	// Initialize form field state
	let title = $state('');
	let slug = $state('');
	let subtitle = $state('');
	let description = $state('');
	let category = $state('men');
	let basePrice = $state<number | ''>('');
	let compareAtPrice = $state<number | ''>('');
	let detailsText = $state('');
	let careText = $state('');
	let imagesText = $state('');
	let tagsText = $state('');
	let featured = $state(false);
	let isNewArrival = $state(false);

	interface FormVariant {
		id: string;
		size: string;
		color: string;
		colorHex: string;
		stock: number;
		sku: string;
		priceAdjustment?: number;
	}

	let variants = $state<FormVariant[]>([]);

	$effect(() => {
		if (data?.product) {
			title = data.product.title;
			slug = data.product.slug;
			subtitle = data.product.subtitle || '';
			description = data.product.description;
			category = data.product.category;
			basePrice = data.product.basePrice;
			compareAtPrice = data.product.compareAtPrice || '';
			detailsText = (data.product.details || []).join('\n');
			careText = (data.product.careInstructions || []).join('\n');
			imagesText = (data.product.images || []).join('\n');
			tagsText = (data.product.tags || []).join(', ');
			featured = Boolean(data.product.featured);
			isNewArrival = Boolean(data.product.isNewArrival);
			variants = data.product.variants.map((v) => ({
				id: v.id,
				size: v.size,
				color: v.color,
				colorHex: v.colorHex,
				stock: v.stock,
				sku: v.sku,
				priceAdjustment: v.priceAdjustment || 0
			}));
		}
	});

	function addVariant() {
		const newId = `var-${Math.random().toString(36).substring(2, 9)}`;
		variants.push({
			id: newId,
			size: 'M',
			color: variants[0]?.color || 'Onyx Black',
			colorHex: variants[0]?.colorHex || '#18181b',
			stock: 10,
			sku: ''
		});
	}

	function removeVariant(index: number) {
		if (variants.length > 1) {
			variants.splice(index, 1);
		}
	}

	let imagePreviews = $derived(
		imagesText
			.split('\n')
			.map((url) => url.trim())
			.filter((url) => url.startsWith('http') || url.startsWith('/'))
	);
</script>

<svelte:head>
	<title>Edit {data.product.title} | ATELIER STUDIO Admin</title>
</svelte:head>

<div class="admin-edit-page">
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
		<header class="form-header">
			<div class="header-pre">GARMENT EDITORIAL REVISION</div>
			<h1 class="page-title">Edit Garment</h1>
			<p class="page-desc">Modify product specifications, pricing, imagery, and variant inventory.</p>
		</header>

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

		<!-- Main Form -->
		<form
			method="POST"
			class="garment-form"
			use:enhance={({ formData }) => {
				isSubmitting = true;
				// Auto-generate SKUs if left empty
				const processedVariants = variants.map((v) => ({
					...v,
					sku:
						v.sku.trim() ||
						`${slug.toUpperCase().slice(0, 4)}-${v.color.toUpperCase().slice(0, 3)}-${v.size}`
				}));
				formData.set('variantsJson', JSON.stringify(processedVariants));

				return async ({ update }) => {
					isSubmitting = false;
					await update();
				};
			}}
		>
			<!-- Card 1: Core Identification -->
			<section class="form-section-card">
				<div class="section-header">
					<h2 class="section-title">1. Essential Identity</h2>
					<p class="section-desc">Garment nomenclature, category mapping, and URL handle.</p>
				</div>

				<div class="form-grid">
					<!-- Title -->
					<div class="form-group col-span-2">
						<label for="title" class="form-label">Garment Title <span class="required">*</span></label>
						<input
							type="text"
							id="title"
							name="title"
							bind:value={title}
							required
							class="form-input"
						/>
					</div>

					<!-- Slug -->
					<div class="form-group">
						<label for="slug" class="form-label">URL Slug <span class="required">*</span></label>
						<div class="input-with-prefix">
							<span class="prefix">/products/</span>
							<input
								type="text"
								id="slug"
								name="slug"
								bind:value={slug}
								required
								class="form-input with-prefix"
							/>
						</div>
					</div>

					<!-- Category -->
					<div class="form-group">
						<label for="category" class="form-label">Category <span class="required">*</span></label>
						<select id="category" name="category" bind:value={category} class="form-select" required>
							<option value="men">Men's Atelier</option>
							<option value="women">Women's Atelier</option>
							<option value="unisex">Unisex Collection</option>
							<option value="outerwear">Outerwear & Coats</option>
							<option value="knitwear">Knitwear & Sweaters</option>
							<option value="accessories">Curated Accessories</option>
						</select>
					</div>

					<!-- Subtitle -->
					<div class="form-group col-span-2">
						<label for="subtitle" class="form-label">Subtitle / Silhouette Tagline</label>
						<input
							type="text"
							id="subtitle"
							name="subtitle"
							bind:value={subtitle}
							class="form-input"
						/>
					</div>

					<!-- Description -->
					<div class="form-group col-span-2">
						<label for="description" class="form-label">Editorial Description <span class="required">*</span></label>
						<textarea
							id="description"
							name="description"
							bind:value={description}
							rows="4"
							required
							class="form-textarea"
						></textarea>
					</div>
				</div>
			</section>

			<!-- Card 2: Pricing -->
			<section class="form-section-card">
				<div class="section-header">
					<h2 class="section-title">2. Pricing Structure</h2>
					<p class="section-desc">Set the standard retail base price and optional markdown comparison.</p>
				</div>

				<div class="form-grid">
					<div class="form-group">
						<label for="basePrice" class="form-label">Base Retail Price (USD $) <span class="required">*</span></label>
						<div class="input-with-prefix">
							<span class="prefix">$</span>
							<input
								type="number"
								id="basePrice"
								name="basePrice"
								bind:value={basePrice}
								min="0"
								step="1"
								required
								class="form-input with-prefix"
							/>
						</div>
					</div>

					<div class="form-group">
						<label for="compareAtPrice" class="form-label">Compare-At / Strikethrough Price (USD $)</label>
						<div class="input-with-prefix">
							<span class="prefix">$</span>
							<input
								type="number"
								id="compareAtPrice"
								name="compareAtPrice"
								bind:value={compareAtPrice}
								min="0"
								step="1"
								class="form-input with-prefix"
							/>
						</div>
					</div>
				</div>
			</section>

			<!-- Card 3: Variants & Inventory -->
			<section class="form-section-card">
				<div class="section-header-row">
					<div>
						<h2 class="section-title">3. Variants & Inventory Matrix</h2>
						<p class="section-desc">Manage size, color combinations, and warehouse inventory stock.</p>
					</div>
					<button type="button" class="btn btn-outline btn-xs" onclick={addVariant}>
						+ Add Single Variant
					</button>
				</div>

				<!-- Variants Table -->
				<div class="variants-table-wrapper">
					<table class="variants-table">
						<thead>
							<tr>
								<th>Size</th>
								<th>Color Name</th>
								<th>Color Hex</th>
								<th>Warehouse Stock</th>
								<th>SKU Code</th>
								<th class="text-right">Action</th>
							</tr>
						</thead>
						<tbody>
							{#each variants as variant, i}
								<tr>
									<td>
										<select bind:value={variant.size} class="table-select">
											<option value="XS">XS</option>
											<option value="S">S</option>
											<option value="M">M</option>
											<option value="L">L</option>
											<option value="XL">XL</option>
											<option value="XXL">XXL</option>
											<option value="One Size">One Size</option>
										</select>
									</td>
									<td>
										<input
											type="text"
											bind:value={variant.color}
											placeholder="e.g. Onyx Black"
											class="table-input"
											required
										/>
									</td>
									<td>
										<div class="hex-input-wrapper">
											<input type="color" bind:value={variant.colorHex} class="table-color-picker" />
											<input type="text" bind:value={variant.colorHex} class="table-hex-text" />
										</div>
									</td>
									<td>
										<input
											type="number"
											bind:value={variant.stock}
											min="0"
											class="table-input stock-input"
											required
										/>
									</td>
									<td>
										<input
											type="text"
											bind:value={variant.sku}
											placeholder="Auto-generated"
											class="table-input sku-input"
										/>
									</td>
									<td class="text-right">
										<button
											type="button"
											class="btn-delete-row"
											onclick={() => removeVariant(i)}
											disabled={variants.length === 1}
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
			</section>

			<!-- Card 4: Media -->
			<section class="form-section-card">
				<div class="section-header">
					<h2 class="section-title">4. Editorial Imagery</h2>
					<p class="section-desc">Enter image URLs for lookbook shots (one URL per line).</p>
				</div>

				<div class="form-group">
					<label for="images" class="form-label">Image URLs (one per line)</label>
					<textarea
						id="images"
						name="images"
						bind:value={imagesText}
						rows="3"
						class="form-textarea code-style"
					></textarea>
				</div>

				{#if imagePreviews.length > 0}
					<div class="image-previews-container">
						<span class="preview-label">Live Previews ({imagePreviews.length} photos)</span>
						<div class="image-previews-grid">
							{#each imagePreviews as imgUrl, idx}
								<div class="preview-card">
									<img src={imgUrl} alt="Preview {idx + 1}" />
									<span class="preview-badge">{idx === 0 ? 'Primary Cover' : `#${idx + 1}`}</span>
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</section>

			<!-- Card 5: Textile Details -->
			<section class="form-section-card">
				<div class="section-header">
					<h2 class="section-title">5. Textile Specifications & Care</h2>
					<p class="section-desc">Provide material composition, craftsmanship details, and laundering guide.</p>
				</div>

				<div class="form-grid">
					<div class="form-group">
						<label for="details" class="form-label">Textile & Fit Bullet Points (one per line)</label>
						<textarea
							id="details"
							name="details"
							bind:value={detailsText}
							rows="4"
							class="form-textarea"
						></textarea>
					</div>

					<div class="form-group">
						<label for="careInstructions" class="form-label">Laundering & Care Guide (one per line)</label>
						<textarea
							id="careInstructions"
							name="careInstructions"
							bind:value={careText}
							rows="4"
							class="form-textarea"
						></textarea>
					</div>

					<div class="form-group col-span-2">
						<label for="tags" class="form-label">Search & Curated Filter Tags (comma-separated)</label>
						<input
							type="text"
							id="tags"
							name="tags"
							bind:value={tagsText}
							class="form-input"
						/>
					</div>
				</div>
			</section>

			<!-- Card 6: Merchandising Toggles -->
			<section class="form-section-card">
				<div class="section-header">
					<h2 class="section-title">6. Merchandising Flags</h2>
					<p class="section-desc">Feature this item on homepage curations and mark as a seasonal release.</p>
				</div>

				<div class="toggles-grid">
					<label class="toggle-card">
						<input type="checkbox" name="featured" bind:checked={featured} class="toggle-checkbox" />
						<div class="toggle-info">
							<span class="toggle-title">Featured Curated Highlight</span>
							<span class="toggle-desc">Showcases this piece in the homepage hero curation.</span>
						</div>
					</label>

					<label class="toggle-card">
						<input type="checkbox" name="isNewArrival" bind:checked={isNewArrival} class="toggle-checkbox" />
						<div class="toggle-info">
							<span class="toggle-title">New Seasonal Arrival</span>
							<span class="toggle-desc">Displays the distinctive 'NEW' editorial badge on product cards.</span>
						</div>
					</label>
				</div>
			</section>

			<!-- Form Actions Bottom Bar -->
			<div class="form-actions-bar">
				<a href="/admin/products" class="btn btn-outline">Cancel</a>
				<button type="submit" class="btn btn-primary btn-save" disabled={isSubmitting}>
					{#if isSubmitting}
						<span>Saving Changes...</span>
					{:else}
						<span>Update Garment</span>
					{/if}
				</button>
			</div>
		</form>
	</div>
</div>

<style>
	.admin-edit-page {
		padding: 2.5rem 0 6rem;
		background: var(--bg-primary);
		min-height: calc(100vh - 8rem);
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
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-subtle);
		padding-bottom: 1.5rem;
	}

	.header-pre {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		color: var(--text-muted);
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

	.garment-form {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.form-section-card {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 2rem;
		box-shadow: var(--shadow-sm);
	}

	.section-header {
		margin-bottom: 1.5rem;
	}

	.section-header-row {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.section-title {
		font-family: var(--font-serif);
		font-size: 1.25rem;
		font-weight: 500;
		color: var(--text-primary);
		margin-bottom: 0.25rem;
	}

	.section-desc {
		font-size: 0.8125rem;
		color: var(--text-muted);
	}

	.form-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 640px) {
		.form-grid {
			grid-template-columns: 1fr 1fr;
		}

		.col-span-2 {
			grid-column: span 2;
		}
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	.form-label {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-primary);
		letter-spacing: 0.01em;
	}

	.required {
		color: #dc2626;
	}

	.input-with-prefix {
		display: flex;
		align-items: center;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		background: var(--bg-surface);
		overflow: hidden;
	}

	.input-with-prefix .prefix {
		padding: 0 0.75rem;
		background: var(--bg-subtle);
		color: var(--text-muted);
		font-size: 0.8125rem;
		font-weight: 500;
		border-right: 1px solid var(--border-subtle);
		height: 2.625rem;
		display: flex;
		align-items: center;
	}

	.input-with-prefix .form-input.with-prefix {
		border: none;
		border-radius: 0;
	}

	.form-input,
	.form-select,
	.form-textarea {
		font-family: inherit;
		font-size: 0.875rem;
		padding: 0.625rem 0.875rem;
		background: var(--bg-surface);
		border: 1px solid var(--border-default);
		border-radius: var(--radius-md);
		color: var(--text-primary);
		outline: none;
		transition: border-color var(--duration-fast) ease;
		width: 100%;
	}

	.form-input:focus,
	.form-select:focus,
	.form-textarea:focus {
		border-color: var(--text-primary);
	}

	.form-textarea.code-style {
		font-family: monospace;
		font-size: 0.8125rem;
		line-height: 1.5;
	}

	/* Variants Table */
	.variants-table-wrapper {
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		overflow-x: auto;
		margin-top: 1rem;
	}

	.variants-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.8125rem;
		text-align: left;
	}

	.variants-table th {
		background: var(--bg-subtle);
		padding: 0.75rem 1rem;
		font-size: 0.6875rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		border-bottom: 1px solid var(--border-subtle);
	}

	.variants-table td {
		padding: 0.75rem 1rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.variants-table tr:last-child td {
		border-bottom: none;
	}

	.table-select,
	.table-input {
		font-family: inherit;
		font-size: 0.8125rem;
		padding: 0.375rem 0.5rem;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: #ffffff;
	}

	.stock-input {
		width: 5rem;
		text-align: center;
		font-weight: 600;
	}

	.sku-input {
		font-family: monospace;
		width: 8rem;
	}

	.hex-input-wrapper {
		display: flex;
		align-items: center;
		gap: 0.375rem;
	}

	.table-color-picker {
		width: 1.75rem;
		height: 1.75rem;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		padding: 0;
		cursor: pointer;
		background: none;
	}

	.table-hex-text {
		font-family: monospace;
		font-size: 0.75rem;
		width: 4.5rem;
		padding: 0.375rem 0.5rem;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
	}

	.btn-delete-row {
		background: none;
		border: none;
		color: var(--text-muted);
		font-size: 0.875rem;
		cursor: pointer;
		padding: 0.25rem 0.5rem;
		border-radius: var(--radius-sm);
	}

	.btn-delete-row:hover:not(:disabled) {
		color: #dc2626;
		background: #fef2f2;
	}

	.btn-delete-row:disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}

	.text-right {
		text-align: right;
	}

	/* Image Previews */
	.image-previews-container {
		margin-top: 1.25rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border-subtle);
	}

	.preview-label {
		display: block;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-muted);
		margin-bottom: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.image-previews-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
		gap: 0.75rem;
	}

	.preview-card {
		position: relative;
		aspect-ratio: 3/4;
		border-radius: var(--radius-md);
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		background: var(--bg-subtle);
	}

	.preview-card img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.preview-badge {
		position: absolute;
		bottom: 0.375rem;
		left: 0.375rem;
		background: rgba(0, 0, 0, 0.75);
		color: #ffffff;
		font-size: 0.625rem;
		font-weight: 600;
		padding: 0.125rem 0.375rem;
		border-radius: var(--radius-sm);
	}

	/* Toggles */
	.toggles-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	@media (min-width: 640px) {
		.toggles-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	.toggle-card {
		display: flex;
		align-items: flex-start;
		gap: 0.875rem;
		padding: 1rem;
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-md);
		cursor: pointer;
		transition: border-color var(--duration-fast) ease;
	}

	.toggle-card:hover {
		border-color: var(--border-default);
	}

	.toggle-checkbox {
		margin-top: 0.25rem;
		width: 1.125rem;
		height: 1.125rem;
		cursor: pointer;
		accent-color: var(--text-primary);
	}

	.toggle-info {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.toggle-title {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.toggle-desc {
		font-size: 0.75rem;
		color: var(--text-muted);
		line-height: 1.4;
	}

	/* Bottom Bar */
	.form-actions-bar {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 1rem;
		padding: 1.5rem 0;
	}

	.btn-save {
		min-width: 160px;
	}
</style>
