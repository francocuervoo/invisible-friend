<script setup>
import { ref, computed, markRaw } from 'vue'
import { useTheme } from './composables/useTheme'
import { useParticipants } from './composables/useParticipants'
import { useDraw } from './composables/useDraw'
import ThemeSelector from './components/ThemeSelector.vue'
import FloatingDecorations from './components/FloatingDecorations.vue'
import WelcomeScreen from './components/WelcomeScreen.vue'
import ParticipantsForm from './components/ParticipantsForm.vue'
import SummaryScreen from './components/SummaryScreen.vue'
import DrawScreen from './components/DrawScreen.vue'

const { theme } = useTheme()
const { clearParticipants } = useParticipants()
const { resetDraw } = useDraw()

const screens = {
  welcome: markRaw(WelcomeScreen),
  participants: markRaw(ParticipantsForm),
  summary: markRaw(SummaryScreen),
  draw: markRaw(DrawScreen)
}

const currentScreen = ref('welcome')
const budget = ref(0)

const currentComponent = computed(() => screens[currentScreen.value])

const navigate = (screen) => {
  currentScreen.value = screen
}

const handleContinue = (amount) => {
  budget.value = amount
  navigate('summary')
}

const handleBack = () => {
  const backMap = {
    participants: 'welcome',
    summary: 'participants',
    draw: 'summary'
  }
  navigate(backMap[currentScreen.value] || 'welcome')
}

const handleConfirm = () => {
  navigate('draw')
}

const handleFinish = () => {
  clearParticipants()
  resetDraw()
  budget.value = 0
  navigate('welcome')
}
</script>

<template>
  <div 
    class="min-h-screen transition-all duration-700 relative overflow-hidden"
    :class="theme.background"
  >
    <FloatingDecorations />
    
    <div class="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
      <div class="absolute top-4 right-4">
        <ThemeSelector />
      </div>

      <Transition name="fade" mode="out-in">
        <component 
          :is="currentComponent"
          :key="currentScreen"
          :budget="budget"
          @start="navigate('participants')"
          @back="handleBack"
          @continue="handleContinue"
          @confirm="handleConfirm"
          @finish="handleFinish"
        />
      </Transition>

      <div class="mt-8 flex gap-4 text-3xl opacity-60">
        <span v-for="(deco, i) in theme.decoration.slice(0, 4)" :key="i">
          {{ deco }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
