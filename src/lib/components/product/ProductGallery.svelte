<script lang="ts">
	interface Props {
		images: string[];
		title: string;
	}

	let { images, title }: Props = $props();

	let selectedIndex = $state(0);
	const activeImage = $derived(images[selectedIndex] || images[0] || '');
</script>

<div class="product-gallery">
	<!-- Thumbnail list (Desktop left or bottom on mobile) -->
	{#if images.length > 1}
		<div class="thumbnail-list" role="tablist" aria-label="Product image thumbnails">
			{#each images as img, index}
				<button
					class="thumbnail-btn"
					class:active={selectedIndex === index}
					onclick={() => (selectedIndex = index)}
					aria-label="View photo {index + 1} of {title}"
					role="tab"
					aria-selected={selectedIndex === index}
				>
					<img src={img} alt="{title} preview {index + 1}" loading="lazy" />
				</button>
			{/each}
		</div>
	{/if}

	<!-- Main Display -->
	<div class="main-image-container">
		<img src={activeImage} alt={title} class="main-image" />
	</div>
</div>

<style>
	.product-gallery {
		display: flex;
		flex-direction: column-reverse;
		gap: 1rem;
		width: 100%;
	}

	@media (min-width: 768px) {
		.product-gallery {
			flex-direction: row;
			gap: 1.25rem;
		}
	}

	.thumbnail-list {
		display: flex;
		flex-direction: row;
		gap: 0.75rem;
		overflow-x: auto;
		padding-bottom: 0.25rem;
	}

	@media (min-width: 768px) {
		.thumbnail-list {
			flex-direction: column;
			width: 80px;
			flex-shrink: 0;
			overflow-x: visible;
		}
	}

	.thumbnail-btn {
		width: 72px;
		height: 96px;
		flex-shrink: 0;
		border-radius: var(--radius-sm);
		overflow: hidden;
		border: 1.5px solid transparent;
		opacity: 0.65;
		transition: all var(--duration-fast) ease;
		background: var(--bg-muted);
	}

	.thumbnail-btn:hover {
		opacity: 0.9;
	}

	.thumbnail-btn.active {
		border-color: var(--border-focus);
		opacity: 1;
	}

	.thumbnail-btn img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.main-image-container {
		flex: 1;
		background: var(--bg-muted);
		border-radius: var(--radius-sm);
		overflow: hidden;
		aspect-ratio: 3 / 4;
		position: relative;
	}

	.main-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		transition: transform 0.3s ease;
	}
</style>
