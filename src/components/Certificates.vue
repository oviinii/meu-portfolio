<template>
  <section id="certificates" class="certificates">
    <div class="container">
      <h2>Certificados <span>& Cursos</span></h2>

      <div class="certificates-grid">
        <div v-for="cert in certificates" :key="cert.name" class="cert-card">
          <div class="cert-icon">📜</div>
          <div class="cert-info">
            <h3>{{ cert.name }}</h3>
            <p>{{ cert.institution }}</p>
            <span class="cert-date">{{ cert.date }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Certificates',
  data() {
    return {
      certificates: [
        {
          name: 'Curso de Angular',
          institution: 'Rodrigo Branas',
          date: '2022',
        },
        {
          name: 'Google AdWords',
          institution: 'Udemy',
          date: '2021',
        },
        {
          name: 'Curso MercadoLivre Platinum',
          institution: 'Hotmart',
          date: '2021',
        },
        {
          name: 'Facebook ADS',
          institution: 'Udemy',
          date: '2021',
        },
        {
          name: 'Mercado Livre',
          institution: 'Udemy',
          date: '2021',
        },
        {
          name: 'Introdução ao Hacking e Penteste',
          institution: 'Solyd Offensive Security',
          date: '2020',
        },
      ],
    }
  },
}
</script>

<style scoped>
.certificates {
  background: var(--white);
}

.certificates-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.cert-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: var(--light);
  padding: 1.5rem;
  border-radius: 1rem;
  transition: all 0.3s ease;
}

.cert-card:hover {
  transform: translateX(5px);
  box-shadow: var(--shadow);
}

.cert-icon {
  font-size: 2.5rem;
}

.cert-info h3 {
  font-size: 1.1rem;
  margin-bottom: 0.3rem;
  color: var(--dark);
}

.cert-info p {
  color: var(--secondary);
  font-size: 0.9rem;
}

.cert-date {
  display: inline-block;
  margin-top: 0.3rem;
  font-size: 0.8rem;
  color: var(--primary);
  font-weight: 500;
}

@media (max-width: 768px) {
  .certificates-grid {
    grid-template-columns: 1fr;
  }
}
</style>
