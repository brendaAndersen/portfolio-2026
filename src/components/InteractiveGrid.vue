<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const gridRef = ref<HTMLDivElement | null>(null)

// posição real do mouse e posição "suavizada" (lerp)
const mouse = { x: 0, y: 0 }
const glow = { x: 0, y: 0 }
let rafId: number

function handleMouseMove(e: MouseEvent) {
  const rect = gridRef.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
}

function animate() {
  glow.x += (mouse.x - glow.x) * 0.08
  glow.y += (mouse.y - glow.y) * 0.08

  gridRef.value?.style.setProperty('--x', `${glow.x}px`)
  gridRef.value?.style.setProperty('--y', `${glow.y}px`)

  rafId = requestAnimationFrame(animate)
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
  rafId = requestAnimationFrame(animate)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  cancelAnimationFrame(rafId)
})
</script>

<template>
  <div ref="gridRef" class="interactive-grid">
    <div class="grid-lines" />
    <div class="glow" />
  </div>
</template>

<style scoped>
.interactive-grid {
  position: absolute;
  inset: 0;
  overflow: hidden;
  --x: 50%;
  --y: 50%;
}
.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(to right, rgba(255, 255, 255, 0.06) 0 1px, transparent 1px 64px),
    repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 0 1px, transparent 1px 64px);
}

.glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    200px circle at var(--x) var(--y),
    rgba(168, 85, 247, 0.25),
    transparent 60%
  );
  pointer-events: none;
}
</style>
