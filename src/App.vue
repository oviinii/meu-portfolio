<template>
  <div id="app">
    <!-- Cena 3D dirigida pelo scroll -->
    <SceneBackground />
    <div class="vignette" aria-hidden="true"></div>
    <div class="noise" aria-hidden="true"></div>

    <Header />

    <!-- trilha de progresso dos capítulos -->
    <nav class="rail" aria-label="Progresso da página">
      <a
        v-for="(chapter, i) in chapters"
        :key="chapter.id"
        :href="`#${chapter.id}`"
        class="rail-dot"
        :class="{ active: activeChapter === i }"
        :aria-label="chapter.label"
      >
        <span class="rail-label">{{ chapter.label }}</span>
        <span class="rail-point"></span>
      </a>
    </nav>

    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>

    <Footer />
  </div>
</template>

<script>
import Lenis from 'lenis'
import Header from './components/Header.vue'
import SceneBackground from './components/SceneBackground.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    SceneBackground,
    Hero,
    About,
    Skills,
    Projects,
    Contact,
    Footer,
  },
  data() {
    return {
      activeChapter: 0,
      chapters: [
        { id: 'hero', label: 'Início' },
        { id: 'about', label: 'Sobre' },
        { id: 'skills', label: 'Stack' },
        { id: 'projects', label: 'Projetos' },
        { id: 'contact', label: 'Contato' },
      ],
      lenis: null,
      observer: null,
      anchorHandler: null,
    }
  },
  mounted() {
    this.initSmoothScroll()
    this.observeChapters()
  },
  beforeUnmount() {
    this.lenis?.destroy()
    this.observer?.disconnect()
    if (this.anchorHandler) document.removeEventListener('click', this.anchorHandler)
  },
  methods: {
    initSmoothScroll() {
      // respeita quem prefere menos movimento
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      this.lenis = new Lenis({ lerp: 0.09, autoRaf: true })
      // âncoras internas continuam funcionando com o Lenis
      this.anchorHandler = (e) => {
        const link = e.target.closest('a[href^="#"]')
        if (!link) return
        const el = document.querySelector(link.getAttribute('href'))
        if (!el) return
        e.preventDefault()
        this.lenis.scrollTo(el, { offset: 0, duration: 1.4 })
      }
      document.addEventListener('click', this.anchorHandler)
    },
    observeChapters() {
      const sections = [...document.querySelectorAll('main > section')]
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('visible')
            const i = sections.indexOf(entry.target)
            if (i !== -1) this.activeChapter = i
          })
        },
        { threshold: 0.25 },
      )
      sections.forEach((el) => this.observer.observe(el))
    },
  },
}
</script>

<style>
#app {
  min-height: 100vh;
  position: relative;
}

/* escurece as bordas para dar profundidade sobre a cena 3D */
.vignette {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 45%, rgba(5, 6, 10, 0.85) 100%);
}

/* textura sutil de grão */
.noise {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E");
}

/* ---------------------------------------------------------- trilha lateral */
.rail {
  position: fixed;
  right: 1.6rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  z-index: 50;
}

.rail-dot {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  justify-content: flex-end;
}

.rail-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-faint);
  opacity: 0;
  transform: translateX(6px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    color 0.3s ease;
}

.rail-dot:hover .rail-label,
.rail-dot.active .rail-label {
  opacity: 1;
  transform: translateX(0);
}

.rail-dot.active .rail-label {
  color: var(--text);
}

.rail-point {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--text-faint);
  transition:
    background 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.3s ease;
}

.rail-dot.active .rail-point {
  background: var(--secondary);
  box-shadow: 0 0 12px var(--secondary);
  transform: scale(1.35);
}

@media (max-width: 768px) {
  .rail {
    right: 0.8rem;
  }

  .rail-label {
    display: none;
  }
}
</style>
