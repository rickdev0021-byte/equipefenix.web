<script lang="ts">
	const discordUrl = 'https://discord.gg/equipefenix';
</script>

<section class="final-cta">
	<div class="container">
		<h2 class="title">Pronto para evoluir?</h2>
		<p class="subtitle">Junte-se à comunidade e comece sua jornada hoje.</p>
		<a href={discordUrl} class="cta-button" target="_blank" rel="noopener noreferrer">
			Entrar na Equipe Fênix
		</a>
	</div>
</section>

<style>
	.final-cta {
		padding: 6rem 1.5rem;
		background: linear-gradient(180deg, #111111 0%, #0B0B0B 100%);
		text-align: center;
	}

	.container {
		max-width: 600px;
		margin: 0 auto;
	}

	.title {
		font-size: clamp(2rem, 5vw, 3rem);
		font-weight: 800;
		margin-bottom: 1rem;
		background: linear-gradient(135deg, #FFFFFF 0%, #E0E0E0 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.subtitle {
		font-size: 1.125rem;
		color: #A0A0A0;
		margin-bottom: 2rem;
	}

	.cta-button {
		display: inline-block;
		padding: 1.25rem 2.5rem;
		font-size: 1.125rem;
		font-weight: 600;
		color: #0B0B0B;
		background: #FF7A00;
		border-radius: 8px;
		text-decoration: none;
		transition: all 0.2s ease;
		box-shadow: 0 0 20px rgba(255, 122, 0, 0.3);
	}

	.cta-button:hover {
		background: #E66A00;
		transform: translateY(-2px);
		box-shadow: 0 0 30px rgba(255, 122, 0, 0.5);
	}

	@media (max-width: 640px) {
		.final-cta {
			padding: 4rem 1rem;
		}

		.cta-button {
			width: 100%;
		}
	}
</style>