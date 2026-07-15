<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <p>
          &copy; {{ year }} Vinicius Oliveira. Todos os direitos reservados.
        </p>
        <p>Feito com ❤️ e Vue.js</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      year: new Date().getFullYear(),
    }
  },
}
</script>

<style scoped>
.footer {
  background: var(--dark);
  color: var(--white);
  padding: 2rem 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
