<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let searchQuery = $state('');

	let filteredCustomers = $derived(
		data.customers.filter((c) => {
			if (!searchQuery.trim()) return true;
			const q = searchQuery.toLowerCase();
			return (
				c.fullName.toLowerCase().includes(q) ||
				c.email.toLowerCase().includes(q) ||
				c.role.toLowerCase().includes(q)
			);
		})
	);

	function getInitials(name: string): string {
		return name
			.split(' ')
			.map((n) => n[0])
			.slice(0, 2)
			.join('')
			.toUpperCase();
	}
</script>

<svelte:head>
	<title>Customers & Access | ATELIER STUDIO Admin</title>
</svelte:head>

<div class="admin-customers-page">
	<div class="container">
		<!-- Header -->
		<header class="page-header">
			<div>
				<span class="header-pre">CLIENT DIRECTORY & ACCOUNTS</span>
				<h1 class="page-title">Client Accounts</h1>
				<p class="page-desc">Overview of registered client accounts, store roles, and lifetime purchase history.</p>
			</div>

			<div class="header-summary-chips">
				<div class="summary-chip">
					<span class="chip-val">{data.customers.length}</span>
					<span class="chip-lbl">Total Users</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">{data.customers.filter((c) => c.role === 'customer').length}</span>
					<span class="chip-lbl">Clients</span>
				</div>
				<div class="summary-chip">
					<span class="chip-val">{data.customers.filter((c) => c.role === 'admin').length}</span>
					<span class="chip-lbl">Admins</span>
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
					placeholder="Search by client name, email, or role..."
					bind:value={searchQuery}
					class="search-input"
				/>
			</div>
		</div>

		<!-- Customers Table -->
		<div class="table-container">
			{#if filteredCustomers.length === 0}
				<div class="empty-state">
					<p class="empty-title">No client accounts found</p>
					<p class="empty-desc">No accounts match the search query "{searchQuery}".</p>
				</div>
			{:else}
				<table class="customers-table">
					<thead>
						<tr>
							<th>Client Profile</th>
							<th>Email Address</th>
							<th>Role</th>
							<th>Joined Date</th>
							<th>Orders Placed</th>
							<th>Lifetime Spent</th>
							<th class="text-right">Action</th>
						</tr>
					</thead>
					<tbody>
						{#each filteredCustomers as customer (customer.id)}
							<tr>
								<!-- Profile -->
								<td>
									<div class="client-cell">
										<div class="avatar-circle">
											{getInitials(customer.fullName)}
										</div>
										<span class="client-name">{customer.fullName}</span>
									</div>
								</td>

								<!-- Email -->
								<td>
									<a href="mailto:{customer.email}" class="email-link">
										{customer.email}
									</a>
								</td>

								<!-- Role -->
								<td>
									{#if customer.role === 'admin'}
										<span class="role-badge admin">ADMIN</span>
									{:else}
										<span class="role-badge customer">CUSTOMER</span>
									{/if}
								</td>

								<!-- Date -->
								<td>
									<span class="join-date">
										{new Date(customer.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
									</span>
								</td>

								<!-- Orders -->
								<td>
									<span class="orders-count">{customer.ordersCount} {customer.ordersCount === 1 ? 'order' : 'orders'}</span>
								</td>

								<!-- Spending -->
								<td>
									<span class="spending-val">${customer.totalSpent}</span>
								</td>

								<!-- Action -->
								<td class="text-right">
									<a href="mailto:{customer.email}" class="action-btn-sm" title="Send email to {customer.fullName}">
										Contact ✉
									</a>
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
	.admin-customers-page {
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
		padding: 0.5rem 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 80px;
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
		margin-bottom: 1.5rem;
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

	/* Table */
	.table-container {
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		overflow-x: auto;
		box-shadow: var(--shadow-sm);
	}

	.customers-table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
		text-align: left;
	}

	.customers-table th {
		padding: 1rem 1.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
		background: var(--bg-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.customers-table td {
		padding: 1rem 1.25rem;
		border-bottom: 1px solid var(--border-subtle);
		vertical-align: middle;
	}

	.customers-table tr:last-child td {
		border-bottom: none;
	}

	.customers-table tr:hover td {
		background: #fafaf9;
	}

	.client-cell {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.avatar-circle {
		width: 2.25rem;
		height: 2.25rem;
		border-radius: var(--radius-full);
		background: var(--bg-dark);
		color: var(--text-inverse);
		font-size: 0.75rem;
		font-weight: 700;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.client-name {
		font-weight: 600;
		color: var(--text-primary);
	}

	.email-link {
		color: var(--text-secondary);
		text-decoration: none;
	}

	.email-link:hover {
		color: var(--text-primary);
		text-decoration: underline;
	}

	.role-badge {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		padding: 0.15rem 0.5rem;
		border-radius: var(--radius-sm);
		display: inline-block;
	}

	.role-badge.admin {
		background: #fef3c7;
		color: #92400e;
	}

	.role-badge.customer {
		background: var(--bg-subtle);
		color: var(--text-secondary);
	}

	.join-date {
		color: var(--text-muted);
		font-size: 0.8125rem;
	}

	.orders-count {
		font-weight: 500;
		color: var(--text-secondary);
	}

	.spending-val {
		font-weight: 600;
		color: var(--text-primary);
	}

	.action-btn-sm {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--text-primary);
		text-decoration: none;
		padding: 0.3rem 0.625rem;
		background: var(--bg-subtle);
		border-radius: var(--radius-sm);
		display: inline-block;
	}

	.action-btn-sm:hover {
		background: var(--border-subtle);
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
