<script setup>
import { ref, onMounted } from 'vue'
import { useTheme } from '../composables/useTheme'
import { useParticipants } from '../composables/useParticipants'
import { useDraw } from '../composables/useDraw'
import { useEmail } from '../composables/useEmail'

const props = defineProps({
  budget: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['back', 'finish'])

const { theme, themeName } = useTheme()
const { participants } = useParticipants()
const { performDraw, assignments, isDrawComplete } = useDraw()
const { sendAllEmails, isSending, sendProgress, isConfigured } = useEmail()

const stage = ref('drawing')
const emailResults = ref(null)
const drawError = ref('')

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  }).format(amount)
}

const startDraw = async () => {
  try {
    performDraw(participants.value)
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    !isConfigured() && (stage.value = 'complete', drawError.value = 'EmailJS no está configurado. Los emails no fueron enviados.', null) ||
    (stage.value = 'sending', emailResults.value = await sendAllEmails(assignments.value, props.budget, theme.value.name), stage.value = 'complete')
  } catch (error) {
    console.error('Error en el sorteo:', error)
    stage.value = 'error'
    drawError.value = error.message
  }
}

onMounted(() => {
  startDraw()
})
</script>

<template>
  <div 
    class="backdrop-blur-md rounded-3xl p-6 md:p-8 border shadow-2xl max-w-2xl w-full transition-all duration-500"
    :class="[theme.card]"
  >
    <div v-if="stage === 'drawing'" class="text-center py-8">
      <div class="text-7xl mb-6 animate-bounce">🎲</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-4"
        :class="theme.title"
      >
        Realizando sorteo...
      </h2>
      <div class="flex justify-center gap-2 mb-4">
        <span 
          v-for="i in 3" 
          :key="i"
          class="w-3 h-3 rounded-full animate-pulse"
          :class="theme.button"
          :style="{ animationDelay: `${i * 0.2}s` }"
        ></span>
      </div>
      <p :class="theme.textMuted">
        Asignando amigos invisibles...
      </p>
    </div>

    <div v-if="stage === 'sending'" class="text-center py-8">
      <div class="text-7xl mb-6">📧</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-4"
        :class="theme.title"
      >
        Enviando emails...
      </h2>
      
      <div class="w-full max-w-xs mx-auto mb-4">
        <div 
          class="h-3 rounded-full overflow-hidden"
          :class="theme.card"
        >
          <div 
            class="h-full transition-all duration-300 rounded-full"
            :class="theme.button"
            :style="{ width: `${sendProgress}%` }"
          ></div>
        </div>
        <p :class="theme.accent" class="mt-2 font-semibold">
          {{ sendProgress }}%
        </p>
      </div>
      
      <p :class="theme.textMuted">
        Notificando a los participantes...
      </p>
    </div>

    <div v-if="stage === 'complete'" class="text-center">
      <div class="text-7xl mb-6">🎉</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-4"
        :class="theme.title"
      >
        ¡Sorteo completado!
      </h2>
      
      <div 
        v-if="drawError"
        class="rounded-xl p-4 mb-6 text-center text-sm border border-yellow-500/30 bg-yellow-500/10"
      >
        <span class="text-yellow-400">
          ⚠️ {{ drawError }}
        </span>
      </div>

      <div 
        v-if="emailResults"
        class="rounded-xl p-4 mb-6 border"
        :class="[theme.accentBg, theme.card.split(' ')[1]]"
      >
        <p :class="theme.text" class="mb-2">
          📬 Emails enviados: 
          <span class="font-bold text-green-400">{{ emailResults.sent }}</span>
          / {{ emailResults.total }}
        </p>
        <p v-if="emailResults.failed > 0" class="text-red-400 text-sm">
          ❌ Fallaron: {{ emailResults.failed }}
        </p>
      </div>

      <div 
        class="rounded-xl p-4 mb-6 border"
        :class="[theme.card]"
      >
        <p :class="theme.textMuted" class="text-sm mb-1">Monto mínimo</p>
        <p :class="theme.accent" class="text-2xl font-bold mb-4">
          {{ formatCurrency(budget) }}
        </p>
        <p :class="theme.textMuted" class="text-sm mb-1">Participantes</p>
        <p :class="theme.text" class="font-semibold">
          {{ assignments.length }} personas
        </p>
      </div>

      <details class="text-left mb-6">
        <summary 
          class="cursor-pointer py-2 px-4 rounded-lg transition-all duration-200"
          :class="[theme.buttonSecondary, theme.text]"
        >
          👁️ Ver asignaciones (solo organizador)
        </summary>
        <div class="mt-3 space-y-2 max-h-48 overflow-y-auto">
          <div
            v-for="assignment in assignments"
            :key="assignment.giver.id"
            class="p-3 rounded-lg border text-sm"
            :class="theme.card"
          >
            <span :class="theme.text" class="font-medium">{{ assignment.giver.name }}</span>
            <span :class="theme.textMuted"> → </span>
            <span :class="theme.accent" class="font-medium">{{ assignment.receiver.name }}</span>
          </div>
        </div>
      </details>

      <p :class="theme.textMuted" class="text-sm mb-6">
        Cada participante recibió un email con el nombre de su amigo invisible
      </p>

      <button
        @click="emit('finish')"
        class="w-full py-3 px-6 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
        :class="theme.button"
      >
        ✨ Finalizar
      </button>
    </div>

    <div v-if="stage === 'error'" class="text-center py-8">
      <div class="text-7xl mb-6">😵</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-4 text-red-400"
      >
        ¡Ups! Algo salió mal
      </h2>
      <p :class="theme.textMuted" class="mb-6">
        {{ drawError }}
      </p>
      <button
        @click="emit('back')"
        class="py-3 px-6 rounded-xl font-semibold transition-all duration-300 border"
        :class="[theme.buttonSecondary, theme.text]"
      >
        Volver
      </button>
    </div>
  </div>
</template>

<style scoped>
details summary::-webkit-details-marker {
  display: none;
}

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
</style>
