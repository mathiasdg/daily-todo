import { onMounted, watch } from 'vue'

export function useDarkMode() {
  const isDark = useState<boolean>('isDark', () => false)

  if (import.meta.client) {
    onMounted(() => {
      const saved = localStorage.getItem('darkMode')
      isDark.value = saved === 'true'
    })
    watch(isDark, v => localStorage.setItem('darkMode', String(v)))
  }

  function toggle() {
    isDark.value = !isDark.value
  }

  return { isDark, toggle }
}
