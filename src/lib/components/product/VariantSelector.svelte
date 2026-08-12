<script lang="ts">
	import type { Product, ProductVariant, ClothingSize } from '$lib/types';
	import { cart } from '$lib/state/cart.svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { toast } from '$lib/state/toast.svelte';

	interface Props {
		product: Product;
	}

	let { product }: Props = $props();

	// Distinct colors available
	const availableColors = $derived(
		Array.from(
			new Map(product.variants.map((v) => [v.color, { name: v.color, hex: v.colorHex }])).values()
		)
	);

	// Currently selected Color & Size
	let selectedColor = $state('');
	let selectedSize = $state<ClothingSize | ''>('');

	// Distinct sizes available for the currently selected color
	const sizesForColor = $derived(
		product.variants
			.filter((v) => v.color === (selectedColor || availableColors[0]?.name))
			.map((v) => ({ size: v.size, stock: v.stock }))
	);

	// The active matching variant
	const currentVariant = $derived<ProductVariant | undefined>(
		product.variants.find(
			(v) =>
				v.color === (selectedColor || availableColors[0]?.name) &&
				v.size === (selectedSize || sizesForColor[0]?.size)
		)
	);

	// Current stock status
	const stockLevel = $derived(currentVariant?.stock ?? 0);
	const isOutOfStock = $derived(stockLevel <= 0);
	const isLowStock = $derived(stockLevel > 0 && stockLevel <= 3);

	// Quantity selector
	let quantity = $state(1);

	// Computed active total price
	const currentUnitPrice = $derived(
		product.basePrice + (currentVariant?.priceAdjustment ?? 0)
	);
	const currentTotalPrice = $derived(currentUnitPrice * quantity);

	// Ensure default color and in-stock size are selected reactively
	$effect(() => {
		if (!selectedColor && availableColors.length > 0) {
			selectedColor = availableColors[0].name;
		}
	});

	$effect(() => {
		if (selectedColor) {
			const validSize = sizesForColor.find((s) => s.size === selectedSize);
			if (!validSize || validSize.stock <= 0) {
				const firstInStock = sizesForColor.find((s) => s.stock > 0);
				selectedSize = firstInStock?.size || sizesForColor[0]?.size || '';
			}
		}
	});

	function handleAddToCart() {
		if (!currentVariant || isOutOfStock) return;
		const added = cart.addItem(product, currentVariant, quantity);
		if (!added && !cart.isLoggedIn) {
			const currentPath = page.url.pathname + page.url.search;
			goto(`/login?redirectTo=${encodeURIComponent(currentPath)}`);
			return;
		}
		if (added) {
			quantity = 1;
		}
	}

	function handleDirectCheckout() {
		if (!currentVariant || isOutOfStock) return;
		if (!cart.isLoggedIn) {
			toast.info('Please sign in to proceed directly to checkout.');
			goto(`/login?redirectTo=/checkout`);
			return;
		}
		const added = cart.addItem(product, currentVariant, quantity);
		if (added) {
			cart.closeDrawer();
			goto('/checkout');
		}
	}
</script>

<div class="variant-selector">
	<!-- Color Picker -->
	<div class="selector-group">
		<div class="group-header">
			<span class="group-label">Color / Warna</span>
			<span class="group-selected-val">{selectedColor}</span>
		</div>
		<div class="color-options" role="radiogroup" aria-label="Select garment color">
			{#each availableColors as col}
				<button
					type="button"
					class="color-btn"
					class:active={selectedColor === col.name}
					onclick={() => (selectedColor = col.name)}
					aria-label={col.name}
					title={col.name}
				>
					<span class="color-chip" style="background-color: {col.hex};"></span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Size Picker -->
	<div class="selector-group">
		<div class="group-header">
			<span class="group-label">Size / Ukuran</span>
			{#if selectedSize}
				<span class="group-selected-val">{selectedSize}</span>
			{/if}
		</div>
		<div class="size-options" role="radiogroup" aria-label="Select garment size">
			{#each sizesForColor as item}
				<button
					type="button"
					class="size-btn"
					class:active={selectedSize === item.size}
					class:out-of-stock={item.stock <= 0}
					disabled={item.stock <= 0}
					onclick={() => (selectedSize = item.size)}
					aria-label="{item.size} {item.stock <= 0 ? '(Sold Out)' : ''}"
				>
					<span>{item.size}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Stock Indicator -->
	<div class="stock-status">
		{#if isOutOfStock}
			<span class="stock-badge out-of-stock">
				<span class="status-dot red"></span>
				Sold Out in this combination
			</span>
		{:else if isLowStock}
			<span class="stock-badge low-stock">
				<span class="status-dot amber"></span>
				Only {stockLevel} remaining — order soon
			</span>
		{:else}
			<span class="stock-badge in-stock">
				<span class="status-dot green"></span>
				In Stock ({stockLevel} available)
			</span>
		{/if}
	</div>

	<!-- Quantity Control -->
	<div class="quantity-row">
		<span class="quantity-label">Quantity / Jumlah</span>
		<div class="quantity-control" aria-label="Quantity selector">
			<button
				type="button"
				class="qty-btn"
				disabled={quantity <= 1 || isOutOfStock}
				onclick={() => quantity > 1 && quantity--}
				aria-label="Decrease quantity"
			>
				–
			</button>
			<span class="qty-display">{quantity}</span>
			<button
				type="button"
				class="qty-btn"
				disabled={quantity >= stockLevel || isOutOfStock}
				onclick={() => quantity < stockLevel && quantity++}
				aria-label="Increase quantity"
			>
				+
			</button>
		</div>
	</div>

	<!-- Dual Action Buttons: Masukkan Keranjang & Checkout -->
	<div class="dual-actions-grid">
		<button
			type="button"
			class="btn btn-outline btn-lg action-btn-bag"
			disabled={!currentVariant || isOutOfStock}
			onclick={handleAddToCart}
		>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
				<line x1="3" y1="6" x2="21" y2="6"></line>
				<path d="M16 10a4 4 0 0 1-8 0"></path>
			</svg>
			<span>Masukkan Keranjang</span>
		</button>

		<button
			type="button"
			class="btn btn-primary btn-lg action-btn-checkout"
			disabled={!currentVariant || isOutOfStock}
			onclick={handleDirectCheckout}
		>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
				<path d="M5 12h14"></path>
				<path d="m12 5 7 7-7 7"></path>
			</svg>
			<span>
				{#if isOutOfStock}
					Sold Out
				{:else}
					Checkout • ${currentTotalPrice.toFixed(2)}
				{/if}
			</span>
		</button>
	</div>
</div>

<style>
	.variant-selector {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		padding: 1.5rem 0;
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.selector-group {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.group-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.group-label {
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-primary);
	}

	.group-selected-val {
		font-size: 0.85rem;
		color: var(--text-secondary);
		font-weight: 500;
	}

	.color-options {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.color-btn {
		width: 34px;
		height: 34px;
		border-radius: 50%;
		padding: 2px;
		border: 1.5px solid transparent;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: border-color var(--duration-fast) ease;
	}

	.color-btn:hover {
		border-color: var(--border-default);
	}

	.color-btn.active {
		border-color: var(--border-focus);
	}

	.color-chip {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		border: 1px solid rgba(0, 0, 0, 0.1);
	}

	.size-options {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.size-btn {
		min-width: 46px;
		height: 42px;
		padding: 0 0.875rem;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.85rem;
		font-weight: 600;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--bg-surface);
		color: var(--text-primary);
		transition: all var(--duration-fast) ease;
	}

	.size-btn:hover:not(:disabled) {
		border-color: var(--border-focus);
		background: var(--bg-subtle);
	}

	.size-btn.active {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-color: var(--bg-dark);
	}

	.size-btn.out-of-stock {
		opacity: 0.4;
		text-decoration: line-through;
		cursor: not-allowed;
		background: var(--bg-subtle);
		border-color: var(--border-subtle);
	}

	.stock-status {
		font-size: 0.825rem;
		display: flex;
		align-items: center;
	}

	.stock-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 500;
	}

	.status-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
	}

	.status-dot.green {
		background-color: var(--status-success);
	}

	.status-dot.amber {
		background-color: var(--status-warning);
	}

	.status-dot.red {
		background-color: var(--status-danger);
	}

	.in-stock {
		color: var(--status-success);
	}

	.low-stock {
		color: var(--status-warning);
	}

	.out-of-stock {
		color: var(--status-danger);
	}

	.quantity-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 0.25rem;
	}

	.quantity-label {
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-primary);
	}

	.quantity-control {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--border-default);
		border-radius: var(--radius-sm);
		background: var(--bg-surface);
		height: 42px;
	}

	.qty-btn {
		width: 36px;
		height: 100%;
		font-size: 1.125rem;
		font-weight: 500;
		color: var(--text-secondary);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: background var(--duration-fast) ease;
	}

	.qty-btn:hover:not(:disabled) {
		background: var(--bg-subtle);
		color: var(--text-primary);
	}

	.qty-display {
		width: 32px;
		text-align: center;
		font-size: 0.9rem;
		font-weight: 600;
	}

	/* Dual action buttons */
	.dual-actions-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}

	@media (min-width: 520px) {
		.dual-actions-grid {
			grid-template-columns: 1fr 1.1fr;
		}
	}

	.action-btn-bag {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		height: 50px;
		font-size: 0.9375rem;
		font-weight: 600;
		border: 1.5px solid var(--text-primary);
		color: var(--text-primary);
		background: var(--bg-surface);
		transition: all 0.2s ease;
	}

	.action-btn-bag:hover:not(:disabled) {
		background: var(--bg-subtle);
		color: var(--text-primary);
		border-color: var(--text-primary);
	}

	.action-btn-checkout {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		height: 50px;
		font-size: 0.9375rem;
		font-weight: 600;
	}
</style>
