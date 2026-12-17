<template>
  <section id="skills" class="chapter skills">
    <div class="container">
      <span class="chapter-num">02</span>
      <h2 class="chapter-title">A <em>stack</em></h2>

      <div class="stack">
        <div v-for="group in groups" :key="group.label" class="stack-row">
          <span class="stack-label">{{ group.label }}</span>
          <div class="stack-chips">
            <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
          </div>
        </div>
      </div>

      <p class="stack-note">
        Front é o que eu faço todo dia, mas não paro aí: já entreguei backend em
        Node e Python, banco relacional e automações.
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Skills',
  data() {
    return {
      groups: [
        { label: 'Linguagens', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Python'] },
        { label: 'Frameworks', items: ['React', 'Angular', 'Vue', 'Next.js', 'Node.js'] },
        { label: 'Estilo', items: ['Tailwind', 'Sass', 'CSS Modules'] },
        { label: 'Ferramentas', items: ['Vite', 'Git', 'Figma', 'Docker', 'Prisma'] },
        { label: 'Explorando', items: ['Three.js', 'WebGL'] },
      ],
    }
  },
}
</script>

<style scoped>
.stack {
  border-top: 1px solid var(--line);
}

.stack-row {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 2rem;
  align-items: center;
  padding: 1.4rem 0;
  border-bottom: 1px solid var(--line);
}

.stack-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.stack-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.stack-note {
  margin-top: 2rem;
  max-width: 60ch;
  color: var(--text-dim);
  font-size: 0.95rem;
}

@media (max-width: 640px) {
  .stack-row {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
}
</style>
