<script setup>
import { useTheme } from '../composables/useTheme'
import { useParticipants } from '../composables/useParticipants'

const props = defineProps({
  budget: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['back', 'confirm'])

const { theme } = useTheme()
const { participants, participantCount } = useParticipants()

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  }).format(amount)
}
</script>

<template>
  <div 
    class="backdrop-blur-md rounded-3xl p-6 md:p-8 border shadow-2xl max-w-2xl w-full transition-all duration-500"
    :class="[theme.card]"
  >
    <div class="text-center mb-6">
      <div class="text-5xl mb-4">📋</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-2 transition-colors duration-500"
        :class="theme.title"
      >
        Resumen del Sorteo
      </h2>
      <p :class="theme.textMuted" class="text-sm">
        Verificá los datos antes de realizar el sorteo
      </p>
    </div>

    <div 
      class="rounded-xl p-4 mb-6 text-center border"
      :class="[theme.accentBg, theme.card.split(' ')[1]]"
    >
      <p :class="theme.textMuted" class="text-sm mb-1">Monto mínimo a gastar</p>
      <p :class="theme.accent" class="text-3xl font-bold">
        {{ formatCurrency(budget) }}
      </p>
    </div>

    <div class="mb-6">
      <div 
        class="flex items-center justify-between mb-3 pb-2 border-b"
        :class="theme.card.split(' ')[1]"
      >
        <span :class="theme.text" class="font-semibold">
          👥 Participantes ({{ participantCount }})
        </span>
      </div>

      <div class="space-y-2 max-h-48 overflow-y-auto pr-2">
        <div
          v-for="(participant, index) in participants"
          :key="participant.id"
          class="flex items-center p-3 rounded-xl border transition-all duration-300"
          :class="[theme.card]"
        >
          <div class="flex items-center gap-3 w-full">
            <span 
              class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
              :class="[theme.accentBg, theme.accent]"
            >
              {{ index + 1 }}
            </span>
            <div class="min-w-0 flex-1">
              <p :class="theme.text" class="font-medium truncate">
                {{ participant.name }}
              </p>
              <p :class="theme.textMuted" class="text-xs truncate">
                {{ participant.email }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div 
      class="rounded-xl p-3 mb-6 text-center text-sm border border-yellow-500/30 bg-yellow-500/10"
    >
      <span class="text-yellow-400">
        ⚠️ Al confirmar, se realizará el sorteo y se enviarán los resultados por email
      </span>
    </div>

    <div class="flex gap-3">
      <button
        @click="emit('back')"
        class="flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 border"
        :class="[theme.buttonSecondary, theme.text]"
      >
        Volver
      </button>
      <button
        @click="emit('confirm')"
        class="flex-1 py-3 px-6 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
        :class="theme.button"
      >
        🎲 Realizar Sorteo
      </button>
    </div>
  </div>
</template>

<style scoped>
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
