<script setup>
import { useTheme } from '../composables/useTheme'

const emit = defineEmits(['start'])

const { theme } = useTheme()
</script>

<template>
  <div 
    class="text-center backdrop-blur-md rounded-3xl p-8 md:p-12 border shadow-2xl max-w-lg w-full transition-all duration-500"
    :class="[theme.card]"
  >
    <div class="text-7xl md:text-8xl mb-6 animate-bounce">
      {{ theme.emoji }}
    </div>

    <h1 
      class="text-4xl md:text-5xl font-bold mb-3 tracking-tight transition-colors duration-500"
      :class="theme.title"
    >
      Amigo Invisible
    </h1>

    <p 
      class="text-lg md:text-xl mb-8 transition-colors duration-500"
      :class="theme.subtitle"
    >
      ¡El sorteo más secreto de todos!
    </p>

    <div class="flex justify-center gap-3 text-4xl mb-8">
      <span class="animate-pulse" style="animation-delay: 0s">{{ theme.giftEmoji }}</span>
      <span class="animate-pulse" style="animation-delay: 0.2s">{{ theme.giftEmoji }}</span>
      <span class="animate-pulse" style="animation-delay: 0.4s">{{ theme.giftEmoji }}</span>
    </div>

    <button
      @click="emit('start')"
      class="w-full py-4 px-8 rounded-xl text-white font-bold text-xl shadow-lg transform hover:scale-105 transition-all duration-300 active:scale-95"
      :class="theme.button"
    >
      🚀 Empezar
    </button>

    <p 
      class="mt-6 text-sm transition-colors duration-500"
      :class="theme.textMuted"
    >
      Organizá tu sorteo de amigo invisible en simples pasos
    </p>
  </div>
</template>
