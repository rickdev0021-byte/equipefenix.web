<section class="differential">
	<div class="container">
		<h2 class="section-title">O Diferencial Fênix</h2>
		<div class="comparison">
			<div class="comparison-side traditional">
				<h3>Cursos Comuns</h3>
				<ul>
					<li>
						<span class="icon-x">✗</span>
						Vídeos longos sem prática
					</li>
					<li>
						<span class="icon-x">✗</span>
						Conteúdo defasado rapidamente
					</li>
					<li>
						<span class="icon-x">✗</span>
						Isolamento durante o aprendizado
					</li>
					<li>
						<span class="icon-x">✗</span>
						Teoria sem aplicação real
					</li>
				</ul>
			</div>
			<div class="comparison-side fenix">
				<h3>Equipe Fênix</h3>
				<ul>
					<li>
						<span class="icon-check">✓</span>
						Aprendizado baseado em projetos
					</li>
					<li>
						<span class="icon-check">✓</span>
						Conteúdo atualizado pela comunidade
					</li>
					<li>
						<span class="icon-check">✓</span>
						Colaboração e networking constante
					</li>
					<li>
						<span class="icon-check">✓</span>
						Prática real + code reviews + feedback
					</li>
				</ul>
			</div>
		</div>
	</div>
</section>

<style>
	.differential {
		padding: 6rem 1.5rem;
		background: #0B0B0B;
	}

	.container {
		max-width: 900px;
		margin: 0 auto;
	}

	.section-title {
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		color: #FFFFFF;
	}

	.comparison {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}

	.comparison-side {
		padding: 2rem;
		border-radius: 12px;
	}

	.traditional {
		background: #111111;
		border: 1px solid #222222;
	}

	.fenix {
		background: linear-gradient(135deg, rgba(255, 122, 0, 0.1) 0%, rgba(255, 122, 0, 0.05) 100%);
		border: 1px solid #FF7A00;
	}

	.comparison-side h3 {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 1.5rem;
		color: #FFFFFF;
	}

	.fenix h3 {
		color: #FF7A00;
	}

	.comparison-side ul {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.comparison-side li {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		color: #A0A0A0;
		line-height: 1.5;
	}

	.icon-x {
		flex-shrink: 0;
		color: #666666;
	}

	.icon-check {
		flex-shrink: 0;
		color: #FF7A00;
		font-weight: 700;
	}

	@media (max-width: 640px) {
		.differential {
			padding: 4rem 1rem;
		}
	}
</style>