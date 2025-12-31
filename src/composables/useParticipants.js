import { ref, computed } from 'vue'

const participants = ref([])

export function useParticipants() {
  const addParticipant = (name, email) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9)
    participants.value.push({
      id,
      name: name.trim(),
      email: email.trim().toLowerCase()
    })
  }

  const removeParticipant = (id) => {
    const index = participants.value.findIndex(p => p.id === id)
    index !== -1 && participants.value.splice(index, 1)
  }

  const updateParticipant = (id, name, email) => {
    const participant = participants.value.find(p => p.id === id)
    participant && (participant.name = name.trim(), participant.email = email.trim().toLowerCase())
  }

  const clearParticipants = () => {
    participants.value = []
  }

  const participantCount = computed(() => participants.value.length)

  const canStartDraw = computed(() => participants.value.length >= 3)

  const isEmailUnique = (email, excludeId = null) => {
    const normalizedEmail = email.trim().toLowerCase()
    return !participants.value.some(
      p => p.email === normalizedEmail && p.id !== excludeId
    )
  }

  return {
    participants,
    addParticipant,
    removeParticipant,
    updateParticipant,
    clearParticipants,
    participantCount,
    canStartDraw,
    isEmailUnique
  }
}
