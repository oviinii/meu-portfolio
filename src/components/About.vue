<template>
  <section id="about" class="about">
    <div class="container">
      <h2>Sobre <span>Mim</span></h2>

      <div class="about-grid">
        <div class="about-text">
          <h3>Desenvolvedor Front-end apaixonado por tecnologia</h3>
          <p>
            Com mais de 7 anos de experiência em desenvolvimento web,
            especializei-me em criar interfaces modernas, responsivas e
            performáticas. Trabalho com as mais recentes tecnologias do
            ecossistema JavaScript para entregar soluções que superam
            expectativas.
          </p>
          <p>
            Minha abordagem combina design centrado no usuário com código limpo
            e bem estruturado, garantindo não apenas uma experiência visual
            incrível, mas também performance e acessibilidade.
          </p>

          <div class="about-info">
            <div class="info-item">
              <span class="label">Nome:</span>
              <span class="value">Vinicius Arruda Oliveira</span>
            </div>
            <div class="info-item">
              <span class="label">Localização:</span>
              <span class="value">Brasil</span>
            </div>
            <div class="info-item">
              <span class="label">Experiência:</span>
              <span class="value">7+ anos</span>
            </div>
            <div class="info-item">
              <span class="label">GitHub:</span>
              <span class="value">@oviinii</span>
            </div>
          </div>
        </div>

        <div class="about-skills">
          <!-- Habilidades -->
          <div class="skill-item">
            <div class="skill-header">
              <span>JavaScript</span>
              <span>95%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" style="width: 95%"></div>
            </div>
          </div>

          <div class="skill-item">
            <div class="skill-header">
              <span>TypeScript</span>
              <span>88%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" style="width: 88%"></div>
            </div>
          </div>

          <div class="skill-item">
            <div class="skill-header">
              <span>Angular</span>
              <span>90%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" style="width: 90%"></div>
            </div>
          </div>

          <div class="skill-item">
            <div class="skill-header">
              <span>React</span>
              <span>85%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" style="width: 85%"></div>
            </div>
          </div>

          <div class="skill-item">
            <div class="skill-header">
              <span>Vue.js</span>
              <span>80%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" style="width: 80%"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
}
</script>

<style scoped>
.about {
  background: var(--white);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

.about-text h3 {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: var(--dark);
}

.about-text p {
  color: var(--secondary);
  margin-bottom: 1.5rem;
  line-height: 1.8;
}

.about-info {
  margin-top: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
}

.info-item .label {
  font-weight: 600;
  color: var(--dark);
  font-size: 0.9rem;
}

.info-item .value {
  color: var(--secondary);
  font-size: 1rem;
}

.about-skills {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.skill-item {
  width: 100%;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.skill-bar {
  width: 100%;
  height: 10px;
  background: #e2e8f0;
  border-radius: 1rem;
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, var(--primary), #6366f1);
  border-radius: 1rem;
  transition: width 1s ease;
}

@media (max-width: 968px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .about-info {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .about-info {
    grid-template-columns: 1fr;
  }
}
</style>
