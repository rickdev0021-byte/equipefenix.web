<section class="how">
	<div class="container">
		<h2 class="section-title">Como Funciona</h2>
		<div class="steps">
			<div class="step">
				<div class="step-number">1</div>
				<div class="step-content">
					<h3>Entre na Comunidade</h3>
					<p>Junte-se ao nosso Discord e conheça pessoas com os mesmos objetivos.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">2</div>
				<div class="step-content">
					<h3>Aprenda com Projetos Reais</h3>
					<p>Trabalhe em projetos que simulam cenários do dia a dia de trabalho.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">3</div>
				<div class="step-content">
					<h3>Colabore com Outros Devs</h3>
					<p>Participe de code reviews, discussions ePair programming.</p>
				</div>
			</div>
			<div class="step">
				<div class="step-number">4</div>
				<div class="step-content">
					<h3>Evolua Constantemente</h3>
					<p>Cresça de iniciante a referência através da prática consistente.</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.how {
		padding: 6rem 1.5rem;
		background: #0B0B0B;
	}

	.container {
		max-width: 800px;
		margin: 0 auto;
	}

	.section-title {
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		color: #FFFFFF;
	}

	.steps {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.step {
		display: flex;
		gap: 1.5rem;
		align-items: flex-start;
		padding: 1.5rem;
		background: #111111;
		border-radius: 12px;
		border: 1px solid #222222;
		transition: all 0.3s ease;
	}

	.step:hover {
		border-color: #FF7A00;
		box-shadow: 0 0 20px rgba(255, 122, 0, 0.15);
	}

	.step-number {
		flex-shrink: 0;
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.25rem;
		font-weight: 700;
		color: #0B0B0B;
		background: #FF7A00;
		border-radius: 8px;
	}

	.step-content h3 {
		font-size: 1.125rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
		color: #FFFFFF;
	}

	.step-content p {
		color: #A0A0A0;
		line-height: 1.6;
	}

	@media (max-width: 640px) {
		.how {
			padding: 4rem 1rem;
		}

		.step {
			flex-direction: column;
			gap: 1rem;
		}

		.step-number {
			width: 40px;
			height: 40px;
			font-size: 1rem;
		}
	}
</style>