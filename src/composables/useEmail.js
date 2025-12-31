import { ref } from 'vue'
import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || ''
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''

const isSending = ref(false)
const sendProgress = ref(0)
const sendErrors = ref([])

export function useEmail() {
  const isConfigured = () => SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY

  const sendAssignmentEmail = async (assignment, budget, themeName) => {
    const templateParams = {
      to_name: assignment.giver.name,
      to_email: assignment.giver.email,
      assigned_name: assignment.receiver.name,
      budget: new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0
      }).format(budget),
      theme: themeName
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      return { success: true, email: assignment.giver.email }
    } catch (error) {
      console.error('Error enviando email:', error)
      return { success: false, email: assignment.giver.email, error: error.message }
    }
  }

  const sendAllEmails = async (assignments, budget, themeName) => {
    isSending.value = true
    sendProgress.value = 0
    sendErrors.value = []

    const results = []
    const total = assignments.length

    for (let i = 0; i < assignments.length; i++) {
      const result = await sendAssignmentEmail(assignments[i], budget, themeName)
      results.push(result)
      
      !result.success && sendErrors.value.push(result)
      
      sendProgress.value = Math.round(((i + 1) / total) * 100)
      
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    isSending.value = false
    
    return {
      total,
      sent: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length,
      errors: sendErrors.value
    }
  }

  const resetEmailState = () => {
    isSending.value = false
    sendProgress.value = 0
    sendErrors.value = []
  }

  return {
    isSending,
    sendProgress,
    sendErrors,
    isConfigured,
    sendAssignmentEmail,
    sendAllEmails,
    resetEmailState
  }
}
