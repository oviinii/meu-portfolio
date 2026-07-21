<template>
  <section id="projects" class="projects">
    <div class="container">
      <h2 class="fade-in">Projetos em <span>Destaque</span></h2>

      <div class="projects-grid">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="project-card parallax-card"
          :style="{ animationDelay: `${index * 0.2}s` }"
        >
          <div class="project-image">
            <div class="project-overlay">
              <span class="project-icon">{{ project.icon }}</span>
            </div>
            <div class="project-glow"></div>
          </div>

          <div class="project-info">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>

            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">
                #{{ tag }}
              </span>
            </div>

            <div class="project-links">
              <a :href="project.github" target="_blank" class="btn btn-primary">
                <span class="btn-content">
                  <span class="btn-text">Ver no GitHub</span>
                  <span class="btn-icon">→</span>
                </span>
              </a>
            </div>
          </div>
        </div>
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
          title: 'IfaSuite',
          description:
            'Sistema completo para Babalawos e sacerdotes de Ifá, desenvolvido com Python para gestão de rituais, consultas e organização de atividades religiosas.',
          tags: ['Python', 'Full Stack', 'Web'],
          icon: '🔮',
          github: 'https://github.com/oviinii/ifasuite',
        },
        {
          title: 'IfaCodex',
          description:
            'Repositório com códigos e ferramentas auxiliares para o ecossistema Ifá, desenvolvido com Vue.js para criar interfaces interativas.',
          tags: ['Vue.js', 'JavaScript', 'Front-end'],
          icon: '📜',
          github: 'https://github.com/oviinii/ifacodex',
        },
        {
          title: 'MVP Site Pedras',
          description:
            'Produto Mínimo Viável (MVP) para um site focado em pedras, provavelmente um e-commerce ou catálogo, construído com JavaScript.',
          tags: ['JavaScript', 'MVP', 'E-commerce'],
          icon: '💎',
          github: 'https://github.com/oviinii/MVP-site-pedras',
        },
        {
          title: 'Meu Portfólio',
          description:
            'Este próprio portfólio imersivo, desenvolvido com Vue.js 3, Vite e animações avançadas para uma experiência de usuário impactante.',
          tags: ['Vue.js', 'Vite', 'CSS3'],
          icon: '🚀',
          github: 'https://github.com/oviinii/meu-portfolio',
        },
        {
          title: 'Perfil GitHub (oviinii)',
          description:
            'Meu repositório de perfil no GitHub, que funciona como um cartão de visita interativo para a comunidade de desenvolvimento.',
          tags: ['Markdown', 'GitHub'],
          icon: '🐙',
          github: 'https://github.com/oviinii/oviinii',
        },
      ],
    }
  },
  mounted() {
    this.observeElements()
  },
  methods: {
    observeElements() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
            }
          })
        },
        { threshold: 0.1 },
      )

      document.querySelectorAll('.fade-in, .parallax-card').forEach((el) => {
        observer.observe(el)
      })
    },
  },
}
</script>

<style scoped>
/* ... (os estilos permanecem os mesmos da versão anterior) ... */
.projects {
  background: var(--dark);
  position: relative;
  overflow: hidden;
}

.projects::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    circle at 30% 50%,
    rgba(108, 99, 255, 0.05) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  background: var(--dark-card);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--border-glow);
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  opacity: 0;
  transform: translateY(50px);
  animation: cardSlideIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
}

@keyframes cardSlideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.project-card:hover {
  transform: translateY(-10px) scale(1.02);
  border-color: var(--primary);
  box-shadow: 0 20px 60px rgba(108, 99, 255, 0.2);
}

.project-image {
  height: 200px;
  background: linear-gradient(135deg, var(--dark-card), var(--primary));
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-overlay {
  position: relative;
  z-index: 2;
}

.project-icon {
  font-size: 5rem;
  filter: drop-shadow(0 0 30px rgba(108, 99, 255, 0.5));
  animation: iconFloat 3s ease-in-out infinite;
}

@keyframes iconFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.project-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle at center,
    rgba(108, 99, 255, 0.2),
    transparent 70%
  );
  animation: glowRotate 10s linear infinite;
}

@keyframes glowRotate {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(1.2);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}

.project-info {
  padding: 1.5rem;
}

.project-info h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.project-info p {
  color: var(--text-secondary);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.tag {
  background: rgba(108, 99, 255, 0.1);
  color: var(--primary);
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid var(--border-glow);
  transition: all 0.3s ease;
}

.tag:hover {
  background: var(--primary);
  color: var(--text-primary);
  transform: scale(1.05);
}

.project-links .btn {
  width: 100%;
  text-align: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
