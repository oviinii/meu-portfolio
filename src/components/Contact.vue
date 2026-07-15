<template>
  <section id="contact" class="contact">
    <div class="container">
      <h2>Entre em <span>Contato</span></h2>

      <div class="contact-container">
        <div class="contact-info">
          <h3>Vamos trabalhar juntos?</h3>
          <p>
            Estou sempre aberto a novas oportunidades, colaborações ou apenas um
            bate-papo sobre tecnologia. Sinta-se à vontade para entrar em
            contato!
          </p>

          <div class="contact-details">
            <div class="contact-item">
              <span class="contact-icon">📧</span>
              <div>
                <strong>Email</strong>
                <p>vinicius@exemplo.com</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📍</span>
              <div>
                <strong>Localização</strong>
                <p>Brasil</p>
              </div>
            </div>
          </div>

          <div class="social-links">
            <a
              href="https://www.linkedin.com/in/vinicius-oliveira-b41613164"
              target="_blank"
              class="social-link"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/viniciusoliveira-dev"
              target="_blank"
              class="social-link"
            >
              GitHub
            </a>
          </div>
        </div>

        <form class="contact-form" @submit.prevent="submitForm">
          <div class="form-group">
            <label for="name">Nome</label>
            <input type="text" id="name" v-model="form.name" required />
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" required />
          </div>

          <div class="form-group">
            <label for="message">Mensagem</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            class="btn btn-primary"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Enviando...' : 'Enviar mensagem' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      form: {
        name: '',
        email: '',
        message: '',
      },
      isSubmitting: false,
    }
  },
  methods: {
    submitForm() {
      this.isSubmitting = true
      // Simular envio
      setTimeout(() => {
        alert('Mensagem enviada com sucesso!')
        this.form = { name: '', email: '', message: '' }
        this.isSubmitting = false
      }, 1500)
    },
  },
}
</script>

<style scoped>
.contact {
  background: var(--white);
}

.contact-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

.contact-info h3 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--dark);
}

.contact-info p {
  color: var(--secondary);
  margin-bottom: 2rem;
  line-height: 1.8;
}

.contact-details {
  margin-bottom: 2rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.contact-icon {
  font-size: 2rem;
}

.contact-item strong {
  display: block;
  color: var(--dark);
}

.contact-item p {
  margin: 0;
  color: var(--secondary);
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  background: var(--light);
  color: var(--dark);
  text-decoration: none;
  border-radius: 0.5rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: var(--primary);
  color: var(--white);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 500;
  color: var(--dark);
}

.form-group input,
.form-group textarea {
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary);
}

@media (max-width: 968px) {
  .contact-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
