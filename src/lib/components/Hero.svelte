<script lang="ts">
	const discordUrl = 'https://discord.gg/equipe-fenix-community-947197239648997386';
</script>

<section class="hero">
	<div class="hero-bg"></div>
	<div class="glow glow-1"></div>
	<div class="glow glow-2"></div>
	<div class="container">
		<div class="badge">Comunidade de Desenvolvedores</div>
		<h1 class="headline">
			<span class="highlight">Transforme</span> curiosidade em domínio.
			<br/>Torne-se <span class="highlight">elite</span>.
		</h1>
		<p class="subheadline">Uma comunidade focada em aprendizado real, prática e evolução constante no desenvolvimento de software.</p>
		<div class="cta-buttons">
			<a href={discordUrl} class="btn btn-primary" target="_blank" rel="noopener noreferrer">
				Entrar na Comunidade
			</a>
			<a href="#sobre" class="btn btn-secondary">
				Saiba mais
			</a>
		</div>
		<div class="stats">
			<div class="stat">
				<span class="stat-number">500+</span>
				<span class="stat-label">Membros Ativos</span>
			</div>
			<div class="stat-divider"></div>
			<div class="stat">
				<span class="stat-number">50+</span>
				<span class="stat-label">Projetos Realizados</span>
			</div>
			<div class="stat-divider"></div>
			<div class="stat">
				<span class="stat-number">100%</span>
				<span class="stat-label">Prática Real</span>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 4rem 1.5rem;
		position: relative;
		overflow: hidden;
		background: #0B0B0B;
	}

	.hero-bg {
		position: absolute;
		inset: 0;
		background-image: url('/logo-sf.png');
		background-repeat: no-repeat;
		background-position: center center;
		background-size: cover;
		opacity: 0.05;
		pointer-events: none;
	}

	.glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(100px);
		pointer-events: none;
	}

	.glow-1 {
		width: 600px;
		height: 600px;
		background: rgba(255, 122, 0, 0.15);
		top: -200px;
		left: 50%;
		transform: translateX(-50%);
	}

	.glow-2 {
		width: 400px;
		height: 400px;
		background: rgba(255, 122, 0, 0.1);
		bottom: -100px;
		right: -100px;
	}

	.container {
		max-width: 900px;
		text-align: center;
		position: relative;
		z-index: 1;
		animation: fadeInUp 0.8s ease-out;
	}

	@keyframes fadeInUp {
		from {
			opacity: 0;
			transform: translateY(30px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.badge {
		display: inline-block;
		padding: 0.5rem 1rem;
		background: rgba(255, 122, 0, 0.1);
		border: 1px solid rgba(255, 122, 0, 0.3);
		border-radius: 50px;
		font-size: 0.875rem;
		font-weight: 500;
		color: #FF7A00;
		margin-bottom: 1.5rem;
	}

	.headline {
		font-size: clamp(2.5rem, 6vw, 4rem);
		font-weight: 800;
		line-height: 1.1;
		margin-bottom: 1.5rem;
		color: #FFFFFF;
	}

	.highlight {
		color: #FF7A00;
		position: relative;
	}

	.subheadline {
		font-size: clamp(1rem, 2vw, 1.25rem);
		color: #A0A0A0;
		margin-bottom: 2.5rem;
		max-width: 600px;
		margin-left: auto;
		margin-right: auto;
	}

	.cta-buttons {
		display: flex;
		gap: 1rem;
		justify-content: center;
		flex-wrap: wrap;
		margin-bottom: 3rem;
	}

	.btn {
		padding: 1rem 2rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 8px;
		text-decoration: none;
		transition: all 0.2s ease;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.btn-primary {
		background: #FF7A00;
		color: #0B0B0B;
		box-shadow: 0 0 30px rgba(255, 122, 0, 0.4);
	}

	.btn-primary:hover {
		background: #E66A00;
		transform: translateY(-2px);
		box-shadow: 0 0 50px rgba(255, 122, 0, 0.6);
	}

	.btn-secondary {
		background: transparent;
		color: #FFFFFF;
		border: 1px solid #333333;
	}

	.btn-secondary:hover {
		border-color: #FF7A00;
		color: #FF7A00;
		box-shadow: 0 0 20px rgba(255, 122, 0, 0.3);
	}

	.stats {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		flex-wrap: wrap;
	}

	.stat {
		text-align: center;
	}

	.stat-number {
		display: block;
		font-size: 1.75rem;
		font-weight: 700;
		color: #FFFFFF;
	}

	.stat-label {
		font-size: 0.875rem;
		color: #666666;
	}

	.stat-divider {
		width: 1px;
		height: 40px;
		background: #333333;
	}

	@media (max-width: 640px) {
		.hero {
			padding: 3rem 1rem;
		}

		.glow-1 {
			width: 300px;
			height: 300px;
		}

		.glow-2 {
			width: 200px;
			height: 200px;
		}

		.btn {
			width: 100%;
			justify-content: center;
		}

		.stats {
			gap: 1.5rem;
		}

		.stat-divider {
			display: none;
		}
	}
</style>