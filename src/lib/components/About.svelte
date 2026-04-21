<section id="sobre" class="about">
	<div class="container">
		<h2 class="section-title">Sobre a Equipe Fênix</h2>
		<p class="section-description">
			A Equipe Fênix é um polo de inovação onde desenvolvedores se reunem para crescer juntos. 
			Mais do que aprender tecnologias, aqui você desenvolve a mentalidade necessária para se destacar no mercado.
		</p>
		<div class="pillars">
			<div class="pillar">
				<div class="pillar-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M12 2L2 7l10 5 10-5-10-5z"/>
						<path d="M2 17l10 5 10-5"/>
						<path d="M2 12l10 5 10-5"/>
					</svg>
				</div>
				<h3>Aprendizado</h3>
				<p>Metodologias práticas que vão direto ao ponto, sem enrolação.</p>
			</div>
			<div class="pillar">
				<div class="pillar-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
					</svg>
				</div>
				<h3>Prática</h3>
				<p>Projetos reais que constroem portfólio e experiência.</p>
			</div>
			<div class="pillar">
				<div class="pillar-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
						<circle cx="9" cy="7" r="4"/>
						<path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
						<path d="M16 3.13a4 4 0 0 1 0 7.75"/>
					</svg>
				</div>
				<h3>Colaboração</h3>
				<p>Crescimento mútuo através do compartilhamento de conhecimento.</p>
			</div>
		</div>
	</div>
</section>

<style>
	.about {
		padding: 6rem 1.5rem;
		background: #0B0B0B;
	}

	.container {
		max-width: 1000px;
		margin: 0 auto;
	}

	.section-title {
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		font-weight: 700;
		text-align: center;
		margin-bottom: 1rem;
		color: #FFFFFF;
	}

	.section-description {
		font-size: 1.125rem;
		text-align: center;
		color: #A0A0A0;
		max-width: 700px;
		margin: 0 auto 4rem;
		line-height: 1.7;
	}

	.pillars {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 2rem;
	}

	.pillar {
		background: #111111;
		padding: 2rem;
		border-radius: 12px;
		border: 1px solid #222222;
		transition: all 0.3s ease;
	}

	.pillar:hover {
		border-color: #FF7A00;
		box-shadow: 0 0 20px rgba(255, 122, 0, 0.15);
		transform: translateY(-4px);
	}

	.pillar-icon {
		width: 48px;
		height: 48px;
		color: #FF7A00;
		margin-bottom: 1rem;
	}

	.pillar-icon svg {
		width: 100%;
		height: 100%;
	}

	.pillar h3 {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 0.75rem;
		color: #FFFFFF;
	}

	.pillar p {
		color: #A0A0A0;
		line-height: 1.6;
	}

	@media (max-width: 640px) {
		.about {
			padding: 4rem 1rem;
		}

		.section-description {
			margin-bottom: 3rem;
		}
	}
</style>