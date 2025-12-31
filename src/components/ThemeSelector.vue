<script setup>
import { useTheme } from '../composables/useTheme'

const { theme, themeName, setTheme, availableThemes } = useTheme()
</script>

<template>
  <div class="flex gap-2 p-2 rounded-xl backdrop-blur-sm" :class="theme.card">
    <button
      v-for="t in availableThemes"
      :key="t.key"
      @click="setTheme(t.key)"
      :title="t.name"
      class="w-10 h-10 rounded-lg transition-all duration-300 text-xl flex items-center justify-center"
      :class="[
        themeName === t.key 
          ? `${theme.button} shadow-lg scale-110` 
          : `${theme.buttonSecondary} opacity-70 hover:opacity-100 hover:scale-105`
      ]"
    >
      {{ t.emoji }}
    </button>
  </div>
</template>

