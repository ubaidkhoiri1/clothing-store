<div class="announcement-bar">
	<div class="container">
		<p class="announcement-text">
			<span>Complimentary express shipping on all orders over $100</span>
			<span class="divider">•</span>
			<span class="hidden-mobile">Complimentary 30-day returns & exchanges</span>
		</p>
	</div>
</div>

<style>
	.announcement-bar {
		background-color: var(--bg-dark);
		color: var(--text-inverse);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		padding: 0.5rem 0;
		text-align: center;
		border-bottom: 1px solid rgba(255, 255, 255, 0.08);
	}

	.announcement-text {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
	}

	.divider {
		opacity: 0.4;
	}

	@media (max-width: 640px) {
		.hidden-mobile {
			display: none;
		}
		.divider {
			display: none;
		}
	}
</style>
