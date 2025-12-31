import { ref, computed } from 'vue'

const themes = {
  christmas: {
    name: 'Navidad',
    emoji: '🎄',
    giftEmoji: '🎁',
    background: 'bg-gradient-to-br from-red-900 via-green-900 to-red-950',
    card: 'bg-red-950/40 border-green-500/30',
    cardHover: 'hover:bg-red-900/50',
    title: 'text-green-300',
    subtitle: 'text-red-200',
    text: 'text-green-100',
    textMuted: 'text-red-300/80',
    button: 'bg-gradient-to-r from-red-600 to-green-600 hover:from-red-500 hover:to-green-500',
    buttonSecondary: 'bg-green-700/50 hover:bg-green-600/50 border-green-500/30',
    input: 'bg-red-950/50 border-green-600/40 focus:border-green-400 text-white placeholder-red-300/50',
    accent: 'text-yellow-400',
    accentBg: 'bg-yellow-500/20',
    decoration: ['❄️', '🎅', '🦌', '⭐', '🔔', '🎀'],
    particles: 'snow'
  },
  summer: {
    name: 'Verano',
    emoji: '☀️',
    giftEmoji: '🎁',
    background: 'bg-gradient-to-br from-orange-400 via-yellow-400 to-amber-500',
    card: 'bg-white/30 border-orange-300/50',
    cardHover: 'hover:bg-white/40',
    title: 'text-orange-900',
    subtitle: 'text-amber-800',
    text: 'text-orange-900',
    textMuted: 'text-amber-700/80',
    button: 'bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-400 hover:to-yellow-400',
    buttonSecondary: 'bg-amber-500/40 hover:bg-amber-400/50 border-amber-500/50',
    input: 'bg-white/40 border-orange-400/50 focus:border-orange-500 text-orange-900 placeholder-amber-600/60',
    accent: 'text-rose-600',
    accentBg: 'bg-rose-500/20',
    decoration: ['🌴', '🏖️', '🌊', '🍹', '🌺', '🐚'],
    particles: 'sun'
  },
  winter: {
    name: 'Invierno',
    emoji: '❄️',
    giftEmoji: '🎁',
    background: 'bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950',
    card: 'bg-blue-950/40 border-cyan-400/20',
    cardHover: 'hover:bg-blue-900/40',
    title: 'text-cyan-300',
    subtitle: 'text-blue-200',
    text: 'text-cyan-100',
    textMuted: 'text-blue-300/70',
    button: 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500',
    buttonSecondary: 'bg-blue-800/50 hover:bg-blue-700/50 border-cyan-500/30',
    input: 'bg-blue-950/60 border-cyan-500/30 focus:border-cyan-400 text-white placeholder-blue-300/50',
    accent: 'text-cyan-400',
    accentBg: 'bg-cyan-500/20',
    decoration: ['⛷️', '🏔️', '☃️', '🧣', '🧤', '🌨️'],
    particles: 'snow'
  }
}

const currentTheme = ref('christmas')

export function useTheme() {
  const theme = computed(() => themes[currentTheme.value])
  
  const setTheme = (themeName) => {
    themes[themeName] && (currentTheme.value = themeName)
  }

  const availableThemes = computed(() => 
    Object.entries(themes).map(([key, value]) => ({
      key,
      name: value.name,
      emoji: value.emoji
    }))
  )

  const themeName = computed(() => currentTheme.value)

  return {
    theme,
    themeName,
    setTheme,
    availableThemes
  }
}
