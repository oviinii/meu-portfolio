<template>
  <section id="contact" class="chapter contact">
    <div class="container">
      <span class="chapter-num">04</span>

      <h2 class="chapter-title contact-title">
        Tem um projeto, uma vaga ou <em>só uma pergunta</em>?
      </h2>

      <p class="contact-sub">Me chama. Eu respondo rápido.</p>

      <a href="mailto:vinicius9141@gmail.com" class="email-link">vinicius9141@gmail.com</a>

      <div class="contact-links">
        <a href="https://www.linkedin.com/in/vinicius-oliveira-b41613164/" target="_blank" rel="noopener" class="btn btn-outline">
          LinkedIn
        </a>
        <a href="https://github.com/oviinii" target="_blank" rel="noopener" class="btn btn-outline">
          GitHub
        </a>
        <a href="https://valores-tarot.vercel.app" target="_blank" rel="noopener" class="btn btn-outline">
          Um projeto ao vivo
        </a>
      </div>

      <div class="contact-foot">
        <span class="dot"></span> São Paulo, Brasil · disponível pra novos projetos
      </div>
    </div>
  </section>
</template>

<script>
export default { name: 'Contact' }
</script>

<style scoped>
.contact {
  min-height: 90vh;
}

.contact-title {
  max-width: 18ch;
}

.contact-sub {
  color: var(--text-dim);
  margin-bottom: 2.5rem;
}

.email-link {
  display: inline-block;
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(1.4rem, 4.5vw, 3rem);
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 3rem;
  position: relative;
}

.email-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 100%;
  height: 2px;
  background: var(--gradient-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease-out);
}

.email-link:hover::after {
  transform: scaleX(1);
}

.contact-links {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.contact-foot {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-faint);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #00ff88;
  box-shadow: 0 0 8px #00ff88;
}
</style>
