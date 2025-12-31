import { ref } from 'vue'

const assignments = ref([])
const isDrawComplete = ref(false)

export function useDraw() {
  const performDraw = (participants) => {
    participants.length < 3 && (() => { throw new Error('Se necesitan al menos 3 participantes') })()

    const shuffled = [...participants]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    const result = shuffled.map((giver, index) => {
      const receiverIndex = (index + 1) % shuffled.length
      return {
        giver: {
          id: giver.id,
          name: giver.name,
          email: giver.email
        },
        receiver: {
          id: shuffled[receiverIndex].id,
          name: shuffled[receiverIndex].name,
          email: shuffled[receiverIndex].email
        }
      }
    })

    assignments.value = result
    isDrawComplete.value = true
    
    return result
  }

  const resetDraw = () => {
    assignments.value = []
    isDrawComplete.value = false
  }

  const getAssignmentForParticipant = (participantId) => {
    return assignments.value.find(a => a.giver.id === participantId)
  }

  return {
    assignments,
    isDrawComplete,
    performDraw,
    resetDraw,
    getAssignmentForParticipant
  }
}
