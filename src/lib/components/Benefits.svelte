<section class="benefits">
	<div class="container">
		<h2 class="section-title">Benefícios</h2>
		<div class="cards">
			<div class="card">
				<div class="card-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
						<circle cx="9" cy="7" r="4"/>
						<path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
						<path d="M16 3.13a4 4 0 0 1 0 7.75"/>
					</svg>
				</div>
				<h3>Networking Real</h3>
				<p>Conexões genuínas com profissionais que estão ativos no mercado.</p>
			</div>
			<div class="card">
				<div class="card-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
						<line x1="8" y1="21" x2="16" y2="21"/>
						<line x1="12" y1="17" x2="12" y2="21"/>
					</svg>
				</div>
				<h3>Projetos Práticos</h3>
				<p>Experiência hands-on que cursos tradicionais não oferecem.</p>
			</div>
			<div class="card">
				<div class="card-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
						<polyline points="17 6 23 6 23 12"/>
					</svg>
				</div>
				<h3>Evolução Constante</h3>
				<p>Crescimento contínuo através de feedback e prática regular.</p>
			</div>
			<div class="card">
				<div class="card-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
					</svg>
				</div>
				<h3>Mentalidade de Elite</h3>
				<p>Desenvolvimento profissional e pessoal para se destacar.</p>
			</div>
		</div>
	</div>
</section>

<style>
	.benefits {
		padding: 6rem 1.5rem;
		background: linear-gradient(180deg, #0B0B0B 0%, #111111 100%);
	}

	.container {
		max-width: 1000px;
		margin: 0 auto;
	}

	.section-title {
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		color: #FFFFFF;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1.5rem;
	}

	.card {
		background: #111111;
		padding: 2rem;
		border-radius: 12px;
		border: 1px solid #222222;
		text-align: center;
		transition: all 0.2s ease;
	}

	.card:hover {
		border-color: #FF7A00;
		transform: translateY(-4px);
		box-shadow: 0 0 20px rgba(255, 122, 0, 0.15);
	}

	.card-icon {
		width: 48px;
		height: 48px;
		margin: 0 auto 1rem;
		color: #FF7A00;
	}

	.card-icon svg {
		width: 100%;
		height: 100%;
	}

	.card h3 {
		font-size: 1.125rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
		color: #FFFFFF;
	}

	.card p {
		color: #A0A0A0;
		font-size: 0.9375rem;
		line-height: 1.6;
	}

	@media (max-width: 640px) {
		.benefits {
			padding: 4rem 1rem;
		}
	}
</style>