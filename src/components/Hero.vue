<template>
  <section id="hero" class="hero">
    <!-- Background 3D -->
    <div class="hero-background">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
      <div class="gradient-orb orb-3"></div>
    </div>

    <div class="container hero-container">
      <div class="hero-content fade-in">
        <div class="hero-badge">
          <span class="badge">
            <span class="pulse-dot"></span>
            Disponível para projetos
          </span>
        </div>

        <h1>
          <span class="greeting">Olá, eu sou</span>
          <span class="name">Vinicius Oliveira</span>
          <span class="typing">Desenvolvedor Front-end</span>
        </h1>

        <p class="hero-description">
          Especialista em criar
          <span class="highlight">interfaces web</span> modernas,
          <span class="highlight">performáticas</span> e centradas na
          <span class="highlight">experiência do usuário</span>.
        </p>

        <div class="hero-buttons">
          <a href="#contact" class="btn btn-primary">
            <span class="btn-content">
              <span class="btn-text">Vamos conversar</span>
              <span class="btn-icon">→</span>
            </span>
          </a>
          <a href="#projects" class="btn btn-outline">
            <span class="btn-content">
              <span class="btn-text">Ver projetos</span>
              <span class="btn-icon">↓</span>
            </span>
          </a>
        </div>

        <div class="hero-stats">
          <div class="stat" v-for="stat in stats" :key="stat.label">
            <span class="stat-number" :data-count="stat.number">
              {{ stat.display }}
            </span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>

      <div class="hero-image fade-in-right">
        <div class="profile-card">
          <div class="profile-picture">
            <img
              src="https://avatars.githubusercontent.com/oviinii"
              alt="Vinicius Oliveira"
              class="profile-img"
            />
            <div class="profile-ring"></div>
          </div>

          <div class="tech-stack">
            <span class="tech-item" v-for="tech in techStack" :key="tech">
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Mouse scroll indicator -->
    <div class="scroll-indicator">
      <span>Scroll</span>
      <div class="mouse">
        <div class="wheel"></div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Hero',
  data() {
    return {
      stats: [
        { number: 7, label: 'Anos de experiência', display: '7+' },
        { number: 30, label: 'Projetos entregues', display: '30+' },
        { number: 15, label: 'Clientes satisfeitos', display: '15+' },
      ],
      techStack: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Vue.js'],
    }
  },
  mounted() {
    // Animações de entrada
    this.animateHero()
  },
  methods: {
    animateHero() {
      const elements = document.querySelectorAll('.fade-in, .fade-in-right')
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

      elements.forEach((el) => observer.observe(el))
    },
  },
}
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding-top: 80px;
}

/* Background com orbes */
.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  animation: orbFloat 20s ease-in-out infinite;
}

.orb-1 {
  width: 600px;
  height: 600px;
  top: -200px;
  right: -100px;
  background: rgba(108, 99, 255, 0.15);
  animation-delay: 0s;
}

.orb-2 {
  width: 400px;
  height: 400px;
  bottom: -100px;
  left: -100px;
  background: rgba(0, 212, 255, 0.1);
  animation-delay: -5s;
}

.orb-3 {
  width: 300px;
  height: 300px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(255, 107, 107, 0.08);
  animation-delay: -10s;
}

@keyframes orbFloat {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(50px, -50px) scale(1.1);
  }
  50% {
    transform: translate(-30px, 30px) scale(0.9);
  }
  75% {
    transform: translate(20px, -20px) scale(1.05);
  }
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-content h1 {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.greeting {
  font-size: 1.2rem;
  color: var(--text-secondary);
  font-weight: 400;
}

.name {
  font-size: 4rem;
  font-weight: 800;
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: nameGlow 3s ease-in-out infinite;
}

@keyframes nameGlow {
  0%,
  100% {
    filter: drop-shadow(0 0 20px var(--primary-glow));
  }
  50% {
    filter: drop-shadow(0 0 60px var(--primary-glow));
  }
}

.typing {
  font-size: 1.8rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-right: 3px solid var(--primary);
  padding-right: 5px;
  display: inline-block;
  animation:
    typing 4s steps(30) infinite,
    blink 0.7s infinite;
}

@keyframes typing {
  0% {
    width: 0;
  }
  50% {
    width: 100%;
  }
  60% {
    width: 100%;
  }
  100% {
    width: 0;
  }
}

@keyframes blink {
  0%,
  100% {
    border-color: var(--primary);
  }
  50% {
    border-color: transparent;
  }
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.highlight {
  color: var(--primary);
  font-weight: 600;
  position: relative;
}

.hero-badge {
  margin-bottom: 2rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(108, 99, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-glow);
  color: var(--text-primary);
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: #00ff88;
  border-radius: 50%;
  display: inline-block;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.5);
    opacity: 0.5;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.btn-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-icon {
  transition: transform 0.3s ease;
}

.btn:hover .btn-icon {
  transform: translateX(5px);
}

.btn-outline .btn-icon {
  transition: transform 0.3s ease;
}

.btn-outline:hover .btn-icon {
  transform: translateY(5px);
}

.hero-stats {
  display: flex;
  gap: 3rem;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  background: var(--gradient-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Profile Card 3D */
.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.profile-card {
  position: relative;
  perspective: 1000px;
}

.profile-picture {
  width: 350px;
  height: 350px;
  border-radius: 50%;
  position: relative;
  transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.profile-picture:hover {
  transform: perspective(1000px) rotateY(10deg) rotateX(10deg);
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid var(--primary);
  box-shadow: 0 0 40px var(--primary-glow);
  position: relative;
  z-index: 2;
}

.profile-ring {
  position: absolute;
  top: -10px;
  left: -10px;
  width: calc(100% + 20px);
  height: calc(100% + 20px);
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: var(--primary);
  border-bottom-color: var(--secondary);
  animation: ringRotate 6s linear infinite;
  z-index: 1;
}

.profile-ring::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 10px;
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  border-radius: 50%;
  border: 2px solid transparent;
  border-left-color: var(--accent);
  border-right-color: #feca57;
  animation: ringRotate 4s linear infinite reverse;
}

@keyframes ringRotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.tech-stack {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  background: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(10px);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  border: 1px solid var(--border-glow);
  z-index: 3;
}

.tech-item {
  font-size: 0.7rem;
  color: var(--text-secondary);
  padding: 0.2rem 0.5rem;
  background: rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  transition: all 0.3s ease;
}

.tech-item:hover {
  color: var(--text-primary);
  background: var(--primary);
  transform: scale(1.05);
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--text-secondary);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  animation: bounce 2s infinite;
}

.mouse {
  width: 25px;
  height: 40px;
  border: 2px solid var(--text-secondary);
  border-radius: 20px;
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.wheel {
  width: 4px;
  height: 10px;
  background: var(--primary);
  border-radius: 2px;
  animation: wheelScroll 2s infinite;
}

@keyframes wheelScroll {
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(15px);
    opacity: 0;
  }
}

@keyframes bounce {
  0%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-10px);
  }
}

@media (max-width: 968px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero-content h1 {
    align-items: center;
  }

  .hero-buttons {
    justify-content: center;
  }

  .hero-stats {
    justify-content: center;
  }

  .profile-picture {
    width: 250px;
    height: 250px;
  }

  .name {
    font-size: 2.5rem;
  }

  .typing {
    font-size: 1.2rem;
  }
}

@media (max-width: 768px) {
  .hero-stats {
    flex-direction: column;
    gap: 1rem;
    align-items: center;
  }

  .tech-stack {
    flex-wrap: wrap;
    justify-content: center;
    bottom: -30px;
  }
}
</style>
