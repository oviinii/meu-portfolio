<template>
  <canvas ref="canvas" class="scene-bg" aria-hidden="true"></canvas>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { createPortfolioScene } from '../three/PortfolioScene'

const canvas = ref(null)
let scene = null

onMounted(() => {
  scene = createPortfolioScene(canvas.value)
})

onBeforeUnmount(() => {
  scene?.dispose()
})
</script>

<style scoped>
.scene-bg {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>
