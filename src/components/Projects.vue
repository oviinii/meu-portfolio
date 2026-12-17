<template>
  <section id="projects" class="chapter projects">
    <div class="container">
      <span class="chapter-num">03</span>
      <h2 class="chapter-title">Projetos <em>selecionados</em></h2>

      <div class="projects-grid">
        <article
          v-for="(project, i) in projects"
          :key="project.title"
          class="project"
          :class="{ featured: i === 0 }"
        >
          <span class="project-index">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-desc">{{ project.description }}</p>
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</span>
          </div>
          <div class="project-links">
            <a :href="project.github" target="_blank" rel="noopener" class="project-link">
              GitHub <span class="arrow">↗</span>
            </a>
            <a v-if="project.live" :href="project.live" target="_blank" rel="noopener" class="project-link live">
              Ao vivo <span class="arrow">↗</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Projects',
  data() {
    return {
      projects: [
        {
          title: 'wp-nuclear',
          description:
            'Auditoria e limpeza de WordPress comprometido via FTP. CLI e dashboard em Python puro, sem nenhuma dependência.',
          tags: ['Python', 'Segurança', 'CLI'],
          github: 'https://github.com/oviinii/wp-nuclear',
        },
        {
          title: 'transcribe-extension',
          description:
            'Extensão de Chrome que transcreve voz em tempo real sem parar quando você troca de aba.',
          tags: ['JavaScript', 'Chrome', 'Web Speech'],
          github: 'https://github.com/oviinii/transcribe-extension',
        },
        {
          title: 'ZinImobili',
          description:
            'Plataforma multi-inquilino de sites para imobiliárias, com painel por imobiliária. Next.js e Prisma.',
          tags: ['Next.js', 'Prisma', 'Multi-tenant'],
          github: 'https://github.com/oviinii/zinimobili',
        },
        {
          title: 'Valores Tarot',
          description:
            'Sistema financeiro para casa de tarot que substitui a planilha. Next.js e Postgres.',
          tags: ['Next.js', 'Postgres', 'Prisma'],
          github: 'https://github.com/oviinii/valores-tarot',
          live: 'https://valores-tarot.vercel.app',
        },
        {
          title: 'GeradorLP',
          description: 'SaaS de criação de landing pages com construtor visual.',
          tags: ['React', 'Node.js', 'Prisma'],
          github: 'https://github.com/oviinii/geradorlp',
        },
      ],
    }
  },
}
</script>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.2rem;
}

.project {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 2rem;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--card);
  backdrop-filter: blur(10px);
  transition:
    border-color 0.4s ease,
    transform 0.4s var(--ease-out),
    box-shadow 0.4s ease;
}

.project:hover {
  border-color: rgba(108, 99, 255, 0.5);
  transform: translateY(-4px);
  box-shadow: 0 24px 60px -24px var(--primary-glow);
}

.project.featured {
  grid-column: 1 / -1;
}

.project-index {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  color: var(--text-faint);
}

.project-title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 500;
  letter-spacing: -0.01em;
}

.project.featured .project-title {
  font-size: clamp(1.9rem, 4vw, 3rem);
}

.project-desc {
  color: var(--text-dim);
  font-size: 0.98rem;
  max-width: 60ch;
  flex: 1;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.project-links {
  display: flex;
  gap: 1.4rem;
  margin-top: 0.4rem;
}

.project-link {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  border-bottom: 1px solid var(--line-strong);
  padding-bottom: 2px;
  transition:
    color 0.3s ease,
    border-color 0.3s ease;
}

.project-link .arrow {
  transition: transform 0.3s var(--ease-out);
}

.project-link:hover {
  color: var(--secondary);
  border-color: var(--secondary);
}

.project-link:hover .arrow {
  transform: translate(2px, -2px);
}

.project-link.live {
  color: var(--secondary);
  border-color: rgba(0, 212, 255, 0.4);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
