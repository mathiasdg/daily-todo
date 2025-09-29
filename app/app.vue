<template>
  <div :class="isDark ? 'dark' : ''" class="min-h-screen transition-all duration-500">
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6 transition-all duration-500">
      <NuxtRouteAnnouncer />
      <div class="max-w-2xl mx-auto">
        <HeaderBar />

        <TodoForm @add="add" />

        <TodoList
          :todos="incompleteTodos"
          variant="incomplete"
          title="Uit te voeren"
          @toggle="toggle"
          @delete="confirmAndRemove"
        />

        <TodoList
          v-if="completedTodos.length > 0"
          :todos="completedTodos"
          variant="complete"
          title="Voltooid"
          @toggle="toggle"
          @delete="confirmAndRemove"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import HeaderBar from '@/components/HeaderBar.vue'
import TodoForm from '@/components/TodoForm.vue'
import TodoList from '@/components/TodoList.vue'
import { useTodos } from '@/composables/useTodos'
import { useDarkMode } from '@/composables/useDarkMode'

const { isDark } = useDarkMode()
const { incompleteTodos, completedTodos, add, toggle, remove } = useTodos()

async function confirmAndRemove(id: number) {
  const Swal = (await import('sweetalert2')).default
  const res = await Swal.fire({
    title: 'Ben je zeker?',
    text: 'Deze taak wordt verwijderd.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Verwijderen',
    cancelButtonText: 'Annuleren',
    confirmButtonColor: '#ef4444',
  })
  if (res.isConfirmed) {
    remove(id)
  }
}
</script>

<style scoped>
/* Page-wide styles only; component-specific CSS lives with components. */
</style>
