<template>
  <div id="app">
    <!-- Background Particles -->
    <div class="background-particles" id="particles"></div>
    <div class="digital-grid"></div>

    <Header />

    <main>
      <Hero />
      <About />
      <Skills />
      <Certificates />
      <Projects />
      <Contact />
    </main>

    <Footer />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Certificates from './components/Certificates.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Hero,
    About,
    Skills,
    Certificates,
    Projects,
    Contact,
    Footer,
  },
  mounted() {
    this.initParticles()
    this.observeSections()
  },
  methods: {
    initParticles() {
      const container = document.getElementById('particles')
      if (!container) return

      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div')
        particle.className = 'particle'
        particle.style.left = Math.random() * 100 + '%'
        particle.style.top = Math.random() * 100 + '%'
        const size = Math.random() * 3 + 2
        particle.style.width = size + 'px'
        particle.style.height = size + 'px'
        particle.style.animationDuration = Math.random() * 10 + 10 + 's'
        particle.style.animationDelay = Math.random() * 10 + 's'
        container.appendChild(particle)
      }
    },
    observeSections() {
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

      document.querySelectorAll('section').forEach((el) => {
        observer.observe(el)
      })
    },
  },
}
</script>

<style>
/* Reset e base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  background: #0a0a0f;
  color: #ffffff;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  position: relative;
}

/* Partículas */
.background-particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.particle {
  position: fixed;
  background: #6c63ff;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0.3;
  animation: floatParticle linear infinite;
  z-index: 0;
}

@keyframes floatParticle {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  25% {
    transform: translate(100px, -50px) scale(1.5);
    opacity: 0.6;
  }
  50% {
    transform: translate(-50px, -100px) scale(0.8);
    opacity: 0.2;
  }
  75% {
    transform: translate(-100px, 50px) scale(1.2);
    opacity: 0.5;
  }
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
}

/* Grade digital */
.digital-grid {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(rgba(108, 99, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(108, 99, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  z-index: 0;
  pointer-events: none;
  animation: gridPulse 10s ease-in-out infinite;
}

@keyframes gridPulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

/* Scroll reveal para seções */
section {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  z-index: 1;
}

section.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Container padrão */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 1;
}

/* Scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #0a0a0f;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #6c63ff, #00d4ff);
  border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
  background: #6c63ff;
}

/* Responsividade */
@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
}
</style>
