<script setup>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { theme, themeName } = useTheme()

const decorations = computed(() => {
  const items = []
  const decoList = theme.value.decoration
  
  for (let i = 0; i < 15; i++) {
    items.push({
      id: i,
      emoji: decoList[i % decoList.length],
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 7,
      size: 1 + Math.random() * 1.5
    })
  }
  return items
})
</script>

<template>
  <div class="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <div
      v-for="deco in decorations"
      :key="`${themeName}-${deco.id}`"
      class="absolute animate-float opacity-40"
      :style="{
        left: `${deco.left}%`,
        animationDelay: `${deco.delay}s`,
        animationDuration: `${deco.duration}s`,
        fontSize: `${deco.size}rem`
      }"
    >
      {{ deco.emoji }}
    </div>
  </div>
</template>

<style scoped>
@keyframes float {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.4;
  }
  90% {
    opacity: 0.4;
  }
  100% {
    transform: translateY(-10vh) rotate(360deg);
    opacity: 0;
  }
}

.animate-float {
  animation: float linear infinite;
}
</style>

