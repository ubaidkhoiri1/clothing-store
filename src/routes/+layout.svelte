<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import AnnouncementBar from '$lib/components/layout/AnnouncementBar.svelte';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import CartDrawer from '$lib/components/cart/CartDrawer.svelte';
	import Toast from '$lib/components/ui/Toast.svelte';
	import { cart } from '$lib/state/cart.svelte';

	let { children } = $props();

	let isAdminRoute = $derived(page.url.pathname.startsWith('/admin'));

	$effect(() => {
		cart.setUser(page.data.user?.id || null);
	});
</script>

<div class="app-layout">
	{#if !isAdminRoute}
		<AnnouncementBar />
		<Navbar />
	{/if}

	<main class="main-content">
		{@render children()}
	</main>

	{#if !isAdminRoute}
		<Footer />
		<CartDrawer />
	{/if}
	<Toast />
</div>

<style>
	.app-layout {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.main-content {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
</style>
