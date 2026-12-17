<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span>© {{ year }} Vinicius Oliveira</span>
      <span class="made">Feito com Vue, Three.js e café</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return { year: new Date().getFullYear() }
  },
}
</script>

<style scoped>
.footer {
  position: relative;
  z-index: 2;
  border-top: 1px solid var(--line);
  padding: 1.6rem 0;
  background: rgba(5, 6, 10, 0.4);
  backdrop-filter: blur(8px);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-faint);
}

.made {
  opacity: 0.8;
}
</style>
