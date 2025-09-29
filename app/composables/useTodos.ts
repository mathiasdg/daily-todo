import { computed, onMounted, watch } from 'vue'

export type Todo = { id: number; text: string; completed: boolean }

export function useTodos() {
  const todos = useState<Todo[]>('todos', () => [
    { id: 1, text: 'Boodschappen doen', completed: false },
    { id: 2, text: 'E-mails beantwoorden', completed: false },
    { id: 3, text: 'Sportoefeningen doen', completed: true },
  ])

  const incompleteTodos = computed(() => todos.value.filter(t => !t.completed))
  const completedTodos = computed(() => todos.value.filter(t => t.completed))

  function add(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    todos.value.push({ id: Date.now(), text: trimmed, completed: false })
  }

  function toggle(id: number) {
    const t = todos.value.find(t => t.id === id)
    if (t) t.completed = !t.completed
  }

  function remove(id: number) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  if (import.meta.client) {
    onMounted(() => {
      const raw = localStorage.getItem('todos')
      if (raw) {
        try {
          todos.value = JSON.parse(raw)
        } catch (err) {
          console.warn('Failed to parse todos from localStorage, clearing corrupted data', err)
          localStorage.removeItem('todos')
        }
      }
    })
    watch(
      todos,
      v => localStorage.setItem('todos', JSON.stringify(v)),
      { deep: true }
    )
  }

  return { todos, incompleteTodos, completedTodos, add, toggle, remove }
}
