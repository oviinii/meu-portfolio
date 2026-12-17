<template>
  <section id="hero" class="chapter hero">
    <div class="container">
      <p class="eyebrow">São Paulo, Brasil · remoto</p>

      <h1 class="title">
        <span class="line">Vinicius</span>
        <span class="line line-accent">Oliveira</span>
      </h1>

      <p class="lede">
        Front-end. Interfaces, sistemas e landing pages que saem do
        <em>Figma</em> e viram <em>produto</em>.
      </p>

      <div class="actions">
        <a href="#projects" class="btn btn-primary">Ver projetos</a>
        <a href="#contact" class="btn btn-outline">Falar comigo</a>
      </div>

      <div class="hero-meta">
        <span class="meta-item"><span class="dot"></span> Disponível pra novos projetos</span>
        <span class="sep">·</span>
        <span class="meta-item">7+ anos de experiência</span>
        <span class="sep">·</span>
        <span class="meta-item">Tech Lead</span>
      </div>

      <div class="scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <span class="arrow">↓</span>
      </div>
    </div>
  </section>
</template>

<script>
export default { name: 'Hero' }
</script>

<style scoped>
.hero {
  min-height: 100vh;
  align-items: center;
  padding-top: 6rem;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 1.6rem;
}

.title {
  display: flex;
  flex-direction: column;
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(3.4rem, 12vw, 9.5rem);
  line-height: 0.92;
  letter-spacing: -0.03em;
  margin-bottom: 1.8rem;
}

.line-accent {
  font-style: italic;
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.lede {
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  color: var(--text-dim);
  max-width: 46ch;
  margin-bottom: 2.4rem;
}

.lede em {
  font-family: var(--font-display);
  font-style: italic;
  color: var(--text);
}

.actions {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 2.6rem;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  flex-wrap: wrap;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-faint);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #00ff88;
  box-shadow: 0 0 8px #00ff88;
}

.sep {
  color: var(--text-faint);
  opacity: 0.5;
}

.scroll-hint {
  position: absolute;
  bottom: 2.2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.arrow {
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}

@media (max-width: 768px) {
  .scroll-hint {
    display: none;
  }
}
</style>
