<script lang="ts">
	import type { PageData } from './$types';
	import ProductGrid from '$lib/components/product/ProductGrid.svelte';

	let { data }: { data: PageData } = $props();

	const collections = [
		{
			title: "Men's Capsule",
			subtitle: 'Structured essentials & organic cottons',
			image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1000&auto=format&fit=crop',
			href: '/products?category=men'
		},
		{
			title: "Women's Tailoring",
			subtitle: 'Draped silhouettes & pure silk-cashmere',
			image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
			href: '/products?category=women'
		},
		{
			title: 'Outerwear & Coats',
			subtitle: 'Italian double-faced wool & raw denim',
			image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop',
			href: '/products?category=outerwear'
		}
	];
</script>

<svelte:head>
	<title>ATELIER STUDIO — Minimalist Luxury Fashion & Timeless Essentials</title>
	<meta
		name="description"
		content="Explore heirloom-quality garments cut from single-origin European mills. Minimalist tailoring, heavyweight cottons, and luxurious knitwear."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="hero-section">
	<div class="hero-background">
		<img
			src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
			alt="Atelier Studio New Season Fashion Editorial"
			class="hero-img"
		/>
		<div class="hero-overlay"></div>
	</div>

	<div class="container hero-container">
		<div class="hero-content">
			<span class="hero-tag">Autumn / Winter Edition</span>
			<h1 class="hero-title">Timeless Form.<br />Pure Discipline.</h1>
			<p class="hero-subtitle">
				A continuous study in understated silhouettes, organic Portuguese cottons, and architectural tailoring built for longevity.
			</p>
			<div class="hero-actions">
				<a href="/products" class="btn btn-primary btn-lg">
					Explore The Collection
				</a>
				<a href="/products?category=outerwear" class="btn btn-secondary btn-lg hero-ghost-btn">
					View Outerwear
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Value Pillars / Guarantees -->
<section class="pillars-section">
	<div class="container">
		<div class="pillars-grid">
			<div class="pillar-item">
				<span class="pillar-icon">01</span>
				<div class="pillar-content">
					<h3 class="pillar-title">Traceable Fibers</h3>
					<p class="pillar-desc">100% GOTS-certified organic cotton and sustainable European flax.</p>
				</div>
			</div>
			<div class="pillar-item">
				<span class="pillar-icon">02</span>
				<div class="pillar-content">
					<h3 class="pillar-title">Single-Origin Mills</h3>
					<p class="pillar-desc">Woven and assembled in multi-generational family mills in Portugal and Japan.</p>
				</div>
			</div>
			<div class="pillar-item">
				<span class="pillar-icon">03</span>
				<div class="pillar-content">
					<h3 class="pillar-title">Complimentary Shipping</h3>
					<p class="pillar-desc">Worldwide express delivery on all orders exceeding $100.</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Featured Categories Grid -->
<section class="collections-section">
	<div class="container">
		<div class="section-intro">
			<span class="section-tag">Curated Directions</span>
			<h2 class="section-heading">Capsules & Categories</h2>
		</div>

		<div class="collections-grid">
			{#each collections as col}
				<a href={col.href} class="collection-card">
					<div class="collection-img-wrap">
						<img src={col.image} alt={col.title} loading="lazy" class="collection-img" />
						<div class="collection-overlay"></div>
					</div>
					<div class="collection-info">
						<h3 class="collection-title">{col.title}</h3>
						<p class="collection-sub">{col.subtitle}</p>
						<span class="collection-cta">Discover Capsule →</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- Featured Curations Showcase -->
<section class="featured-products-section">
	<div class="container">
		<ProductGrid
			products={data.featured}
			title="Featured Essentials"
			subtitle="Selected foundational garments cut for effortless layering and daily permanence."
		/>
		<div class="view-all-row">
			<a href="/products" class="btn btn-secondary btn-lg">
				View Complete Catalog ({data.featured.length + data.newArrivals.length}+ Pieces)
			</a>
		</div>
	</div>
</section>

<!-- Editorial Showcase Banner -->
<section class="editorial-banner">
	<div class="container">
		<div class="editorial-card">
			<div class="editorial-text">
				<span class="editorial-tag">TEXTILE DISPATCH</span>
				<h2 class="editorial-heading">Heavyweight Portuguese French Terry</h2>
				<p class="editorial-body">
					Dense 450 GSM organic loopback terry engineered to resist stretch, maintain architectural form, and soften with each wash cycle. No drawstrings, no branding—pure sculptural drape.
				</p>
				<a href="/products/relaxed-french-terry-hoodie" class="btn btn-primary">
					Shop The Terry Hoodie
				</a>
			</div>
			<div class="editorial-image-wrap">
				<img
					src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop"
					alt="French Terry Textile Close up"
					class="editorial-img"
				/>
			</div>
		</div>
	</div>
</section>

<!-- New Arrivals Grid -->
<section class="new-arrivals-section">
	<div class="container">
		<ProductGrid
			products={data.newArrivals}
			title="New Season Arrivals"
			subtitle="Fresh deliveries from our latest seasonal workshop run."
		/>
	</div>
</section>

<style>
	/* Hero */
	.hero-section {
		position: relative;
		min-height: 84vh;
		display: flex;
		align-items: center;
		color: #ffffff;
		overflow: hidden;
		background: #18181b;
	}

	.hero-background {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.hero-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 30%;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to right,
			rgba(15, 15, 18, 0.85) 0%,
			rgba(15, 15, 18, 0.45) 60%,
			rgba(15, 15, 18, 0.3) 100%
		);
	}

	.hero-container {
		position: relative;
		z-index: 2;
		padding-top: 3rem;
		padding-bottom: 3rem;
	}

	.hero-content {
		max-width: 620px;
	}

	.hero-tag {
		display: inline-block;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.15em;
		color: #d4d4d8;
		margin-bottom: 1rem;
	}

	.hero-title {
		font-family: var(--font-serif);
		font-size: clamp(2.75rem, 6vw, 4.5rem);
		line-height: 1.05;
		font-weight: 400;
		letter-spacing: -0.02em;
		margin-bottom: 1.25rem;
		color: #ffffff;
	}

	.hero-subtitle {
		font-size: 1.05rem;
		line-height: 1.6;
		color: #d4d4d8;
		margin-bottom: 2rem;
		font-weight: 300;
	}

	.hero-actions {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.hero-ghost-btn {
		background: rgba(255, 255, 255, 0.12);
		color: #ffffff;
		border-color: rgba(255, 255, 255, 0.3);
		backdrop-filter: blur(8px);
	}

	.hero-ghost-btn:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.25);
		border-color: #ffffff;
	}

	/* Pillars */
	.pillars-section {
		padding: 3rem 0;
		background: var(--bg-surface);
		border-bottom: 1px solid var(--border-subtle);
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
	}

	@media (min-width: 768px) {
		.pillars-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 3rem;
		}
	}

	.pillar-item {
		display: flex;
		gap: 1.25rem;
		align-items: flex-start;
	}

	.pillar-icon {
		font-family: var(--font-serif);
		font-size: 1.5rem;
		color: var(--text-muted);
		line-height: 1;
	}

	.pillar-title {
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--text-primary);
		margin-bottom: 0.35rem;
		letter-spacing: 0.01em;
	}

	.pillar-desc {
		font-size: 0.85rem;
		color: var(--text-secondary);
		line-height: 1.5;
	}

	/* Collections */
	.collections-section {
		padding: 5rem 0;
	}

	.section-intro {
		text-align: center;
		margin-bottom: 2.5rem;
	}

	.section-tag {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: var(--text-muted);
		display: block;
		margin-bottom: 0.5rem;
	}

	.section-heading {
		font-family: var(--font-serif);
		font-size: clamp(2rem, 3.5vw, 2.75rem);
		font-weight: 400;
	}

	.collections-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	@media (min-width: 768px) {
		.collections-grid {
			grid-template-columns: repeat(3, 1fr);
			gap: 2rem;
		}
	}

	.collection-card {
		display: flex;
		flex-direction: column;
		position: relative;
		border-radius: var(--radius-sm);
		overflow: hidden;
		background: var(--bg-surface);
	}

	.collection-img-wrap {
		position: relative;
		aspect-ratio: 4 / 5;
		overflow: hidden;
		background: var(--bg-muted);
	}

	.collection-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.collection-card:hover .collection-img {
		transform: scale(1.04);
	}

	.collection-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.4) 0%, transparent 60%);
	}

	.collection-info {
		padding: 1.25rem 0.5rem 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.collection-title {
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.collection-sub {
		font-size: 0.85rem;
		color: var(--text-muted);
	}

	.collection-cta {
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-primary);
		margin-top: 0.5rem;
	}

	/* Featured products */
	.featured-products-section {
		padding: 5rem 0;
		background: var(--bg-surface);
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.view-all-row {
		display: flex;
		justify-content: center;
		margin-top: 3.5rem;
	}

	/* Editorial Banner */
	.editorial-banner {
		padding: 5rem 0;
	}

	.editorial-card {
		background: var(--bg-dark);
		color: var(--text-inverse);
		border-radius: var(--radius-md);
		overflow: hidden;
		display: grid;
		grid-template-columns: 1fr;
	}

	@media (min-width: 860px) {
		.editorial-card {
			grid-template-columns: 1.1fr 1fr;
		}
	}

	.editorial-text {
		padding: 3.5rem 2.5rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		gap: 1.25rem;
	}

	.editorial-tag {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		color: var(--text-light);
	}

	.editorial-heading {
		font-family: var(--font-serif);
		font-size: clamp(1.85rem, 3vw, 2.75rem);
		line-height: 1.15;
		font-weight: 400;
	}

	.editorial-body {
		font-size: 0.95rem;
		line-height: 1.6;
		color: #d4d4d8;
		max-width: 480px;
	}

	.editorial-image-wrap {
		min-height: 320px;
		background: #27272a;
	}

	.editorial-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* New arrivals */
	.new-arrivals-section {
		padding: 5rem 0 6rem;
	}
</style>
