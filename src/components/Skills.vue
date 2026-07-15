<template>
  <section id="skills" class="skills">
    <div class="container">
      <h2>Minhas <span>Habilidades</span></h2>

      <div class="skills-grid">
        <div v-for="skill in skills" :key="skill.name" class="skill-card">
          <div class="skill-icon">{{ skill.icon }}</div>
          <h3>{{ skill.name }}</h3>
          <p>{{ skill.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Skills',
  data() {
    return {
      skills: [
        {
          name: 'Angular',
          icon: '🅰️',
          description:
            'Desenvolvimento de aplicações SPA com Angular, RxJS e TypeScript',
        },
        {
          name: 'React',
          icon: '⚛️',
          description:
            'Criação de interfaces modernas com React, Hooks e Context API',
        },
        {
          name: 'TypeScript',
          icon: '📘',
          description: 'Tipagem estática para código mais seguro e escalável',
        },
        {
          name: 'JavaScript',
          icon: '🟨',
          description: 'Domínio em ES6+, programação funcional e assíncrona',
        },
        {
          name: 'Vue.js',
          icon: '🟩',
          description: 'Desenvolvimento com Vue 3, Composition API e Pinia',
        },
        {
          name: 'UI/UX',
          icon: '🎨',
          description: 'Design centrado no usuário e experiência intuitiva',
        },
      ],
    }
  },
}
</script>

<style scoped>
.skills {
  background: var(--light);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.skill-card {
  background: var(--white);
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.skill-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.skill-card h3 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: var(--dark);
}

.skill-card p {
  color: var(--secondary);
  font-size: 0.95rem;
  line-height: 1.6;
}

@media (max-width: 968px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
