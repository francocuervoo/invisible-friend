<script setup>
import { ref } from 'vue'
import { useTheme } from '../composables/useTheme'
import Modal from './Modal.vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'confirm'])

const { theme } = useTheme()

const budget = ref('')
const error = ref('')

const handleConfirm = () => {
  error.value = ''
  
  const amount = parseFloat(budget.value)
  
  ;(budget.value === '' || budget.value === null) && (error.value = 'Ingresá un monto', null) ||
  (isNaN(amount) || amount <= 0) && (error.value = 'Ingresá un monto válido', null) ||
  (emit('confirm', amount), budget.value = '', error.value = '')
}

const handleClose = () => {
  emit('close')
  error.value = ''
}
</script>

<template>
  <Modal :show="show" @close="handleClose">
    <div class="text-center">
      <div class="text-5xl mb-4">💰</div>
      
      <h3 
        class="text-xl font-bold mb-2"
        :class="theme.title"
      >
        Monto mínimo
      </h3>
      
      <p :class="theme.textMuted" class="text-sm mb-6">
        ¿Cuánto es el monto mínimo a gastar en el regalo?
      </p>
      
      <div class="mb-6">
        <div class="relative">
          <span 
            class="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold"
            :class="theme.textMuted"
          >
            $
          </span>
          <input
            v-model="budget"
            type="number"
            min="0"
            step="100"
            placeholder="0"
            class="w-full pl-10 pr-4 py-3 rounded-xl border-2 text-center text-2xl font-bold transition-all duration-300 outline-none"
            :class="[
              theme.input,
              error ? 'border-red-500' : ''
            ]"
            @keydown.enter="handleConfirm"
          />
        </div>
        <p class="text-red-400 text-xs mt-1 h-4">
          {{ error }}
        </p>
      </div>
      
      <div class="flex gap-3">
        <button
          @click="handleClose"
          class="flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 border"
          :class="[theme.buttonSecondary, theme.text]"
        >
          Cancelar
        </button>
        <button
          @click="handleConfirm"
          class="flex-1 py-3 px-4 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
          :class="theme.button"
        >
          Confirmar
        </button>
      </div>
    </div>
  </Modal>
</template>
