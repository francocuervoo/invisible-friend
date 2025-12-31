<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme'
import { useParticipants } from '../composables/useParticipants'
import BudgetModal from './BudgetModal.vue'

const emit = defineEmits(['back', 'continue'])

const { theme } = useTheme()
const { 
  participants, 
  addParticipant, 
  removeParticipant, 
  participantCount,
  canStartDraw
} = useParticipants()

const newName = ref('')
const newEmail = ref('')
const errors = ref({ name: '', email: '' })
const showBudgetModal = ref(false)

const openBudgetModal = () => {
  showBudgetModal.value = true
}

const handleBudgetConfirm = (amount) => {
  showBudgetModal.value = false
  emit('continue', amount)
}

const validateForm = () => {
  errors.value = { name: '', email: '' }
  let isValid = true

  !newName.value.trim() && (errors.value.name = 'El nombre es requerido', isValid = false)
  newName.value.trim() && newName.value.trim().length < 2 && (errors.value.name = 'El nombre debe tener al menos 2 caracteres', isValid = false)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  !newEmail.value.trim() && (errors.value.email = 'El email es requerido', isValid = false)
  newEmail.value.trim() && !emailRegex.test(newEmail.value.trim()) && (errors.value.email = 'Ingresá un email válido', isValid = false)

  return isValid
}

const handleAdd = () => {
  validateForm() && (addParticipant(newName.value, newEmail.value), newName.value = '', newEmail.value = '', errors.value = { name: '', email: '' })
}

const handleKeydown = (e) => {
  e.key === 'Enter' && (e.preventDefault(), handleAdd())
}

const minParticipants = 3
const remainingCount = computed(() => Math.max(0, minParticipants - participantCount.value))
</script>

<template>
  <div 
    class="backdrop-blur-md rounded-3xl p-6 md:p-8 border shadow-2xl max-w-2xl w-full transition-all duration-500"
    :class="[theme.card]"
  >
    <div class="text-center mb-8">
      <div class="text-5xl mb-4">👥</div>
      <h2 
        class="text-2xl md:text-3xl font-bold mb-2 transition-colors duration-500"
        :class="theme.title"
      >
        Agregar Participantes
      </h2>
      <p :class="theme.textMuted" class="text-sm">
        Necesitás al menos 3 participantes para el sorteo
      </p>
    </div>

    <form @submit.prevent="handleAdd" class="mb-6">
      <div class="flex flex-col md:flex-row md:items-start gap-3">
        <div class="flex-1">
          <input
            v-model="newName"
            type="text"
            placeholder="Nombre"
            @keydown="handleKeydown"
            class="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none"
            :class="[
              theme.input,
              errors.name ? 'border-red-500' : ''
            ]"
          />
          <p class="text-red-400 text-xs mt-1 ml-2 h-4">
            {{ errors.name }}
          </p>
        </div>

        <div class="flex-1">
          <input
            v-model="newEmail"
            type="email"
            placeholder="Email"
            @keydown="handleKeydown"
            class="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 outline-none"
            :class="[
              theme.input,
              errors.email ? 'border-red-500' : ''
            ]"
          />
          <p class="text-red-400 text-xs mt-1 ml-2 h-4">
            {{ errors.email }}
          </p>
        </div>

        <button
          type="submit"
          class="px-6 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap md:mt-0"
          :class="theme.button"
        >
          ➕ Agregar
        </button>
      </div>
    </form>

    <div class="mb-6">
      <div 
        class="flex items-center justify-between mb-3 pb-2 border-b"
        :class="theme.card.split(' ')[1]"
      >
        <span :class="theme.text" class="font-semibold">
          Participantes ({{ participantCount }})
        </span>
        <span 
          v-if="remainingCount > 0"
          class="text-xs px-2 py-1 rounded-full"
          :class="[theme.accentBg, theme.accent]"
        >
          Faltan {{ remainingCount }} más
        </span>
        <span 
          v-else
          class="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400"
        >
          ✓ Listo para sortear
        </span>
      </div>

      <div 
        v-if="participants.length === 0"
        class="text-center py-8 rounded-xl border-2 border-dashed"
        :class="[theme.card.split(' ')[1], theme.textMuted]"
      >
        <div class="text-4xl mb-2 opacity-50">🎭</div>
        <p>Aún no hay participantes</p>
        <p class="text-xs mt-1">Agregá nombres usando el formulario de arriba</p>
      </div>

      <div v-else class="space-y-2 max-h-64 overflow-y-auto pr-2">
        <div
          v-for="(participant, index) in participants"
          :key="participant.id"
          class="flex items-center justify-between p-3 rounded-xl border transition-all duration-300"
          :class="[theme.card, theme.cardHover]"
        >
          <div class="flex items-center gap-3">
            <span 
              class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              :class="[theme.accentBg, theme.accent]"
            >
              {{ index + 1 }}
            </span>
            <div>
              <p :class="theme.text" class="font-medium">
                {{ participant.name }}
              </p>
              <p :class="theme.textMuted" class="text-xs">
                {{ participant.email }}
              </p>
            </div>
          </div>
          <button
            @click="removeParticipant(participant.id)"
            class="p-2 rounded-lg text-red-400 hover:bg-red-500/20 transition-all duration-200"
            title="Eliminar participante"
          >
            🗑️
          </button>
        </div>
      </div>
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
        @click="openBudgetModal"
        :disabled="!canStartDraw"
        class="flex-1 py-3 px-6 rounded-xl text-white font-semibold transition-all duration-300"
        :class="[
          canStartDraw 
            ? `${theme.button} hover:scale-105 active:scale-95` 
            : 'bg-gray-500/50 cursor-not-allowed opacity-50'
        ]"
      >
        Continuar
      </button>
    </div>

    <BudgetModal 
      :show="showBudgetModal"
      @close="showBudgetModal = false"
      @confirm="handleBudgetConfirm"
    />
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
