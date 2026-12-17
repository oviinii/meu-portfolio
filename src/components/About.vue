<template>
  <section id="about" class="chapter about">
    <div class="container">
      <span class="chapter-num">01</span>
      <h2 class="chapter-title">Sobre <em>mim</em></h2>

      <div class="about-grid">
        <div class="about-copy">
          <p class="lead">Sete anos colocando interface em produção.</p>
          <p class="prose">
            Comecei em TI em 2018 e passei por agência, e-commerce, produto e
            liderança. Fui Tech Lead na Growth Hack Group, fiz apps de Smart TV
            pra marcas como Uol Play e Watch Brasil na SoftWillians e hoje eu sou
            o front-end da KBZA Marketing de Resultado.
          </p>
          <p class="prose">
            No dia a dia eu uso React, Angular, Vue e TypeScript. Quando o
            projeto pede, também mexo em Node, Python e banco. Gosto de
            performance, de acessibilidade e de código que a próxima pessoa
            consegue ler.
          </p>

          <dl class="facts">
            <div class="fact">
              <dt>Nome</dt>
              <dd>Vinicius Oliveira</dd>
            </div>
            <div class="fact">
              <dt>Base</dt>
              <dd>São Paulo, Brasil (remoto)</dd>
            </div>
            <div class="fact">
              <dt>Hoje</dt>
              <dd>Front-end na KBZA Marketing de Resultado</dd>
            </div>
            <div class="fact">
              <dt>GitHub</dt>
              <dd><a href="https://github.com/oviinii" target="_blank" rel="noopener">@oviinii</a></dd>
            </div>
          </dl>
        </div>

        <aside class="about-side">
          <h3 class="side-title">Certificações</h3>
          <ul class="cert-list">
            <li v-for="cert in certificates" :key="cert.name">
              <span class="cert-name">{{ cert.name }}</span>
              <span class="cert-meta">{{ cert.issuer }}<template v-if="cert.year"> · {{ cert.year }}</template></span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      certificates: [
        { name: 'Design Gráfico UI/UX', issuer: 'Udemy', year: '2022' },
        { name: 'Curso de Angular', issuer: 'Rodrigo Branas', year: '2021' },
        { name: 'Introdução a Hacking e Pentest', issuer: 'Solyd Offensive Security', year: '' },
        { name: 'Google AdWords', issuer: 'Udemy', year: '' },
        { name: 'Facebook ADS', issuer: 'Udemy', year: '' },
      ],
    }
  },
}
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 4rem;
  align-items: start;
}

.facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem 2rem;
  margin-top: 2.5rem;
  border-top: 1px solid var(--line);
  padding-top: 1.8rem;
}

.fact dt {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 0.25rem;
}

.fact dd {
  font-size: 0.95rem;
  color: var(--text);
}

.fact a {
  color: var(--secondary);
}

.fact a:hover {
  text-decoration: underline;
}

.about-side {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--card);
  backdrop-filter: blur(10px);
  padding: 1.8rem;
}

.side-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-faint);
  margin-bottom: 1.2rem;
}

.cert-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cert-list li {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
}

.cert-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.cert-name {
  font-size: 0.95rem;
  color: var(--text);
}

.cert-meta {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-faint);
}

@media (max-width: 968px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

@media (max-width: 560px) {
  .facts {
    grid-template-columns: 1fr;
  }
}
</style>
