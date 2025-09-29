<template>
  <div v-if="variant === 'incomplete'" class="mb-10">
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 dark:from-amber-300 dark:to-orange-400 rounded-full flex items-center justify-center shadow-lg">
        <span class="text-white text-sm font-bold">{{ todos.length }}</span>
      </div>
      <h2 class="text-2xl font-bold text-gray-700 dark:text-slate-300">{{ title }}</h2>
    </div>

    <div class="space-y-4">
      <TodoItem
        v-for="t in todos"
        :key="t.id"
        :todo="t"
        variant="incomplete"
        @toggle="$emit('toggle', $event)"
        @delete="$emit('delete', $event)"
      />
      <EmptyState v-if="todos.length === 0" />
    </div>
  </div>

  <div v-else>
    <div class="flex items-center gap-3 mb-6">
      <div class="w-10 h-10 bg-gradient-to-r from-emerald-400 to-green-500 dark:from-emerald-300 dark:to-green-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
        <span class="text-white text-sm font-bold">{{ todos.length }}</span>
      </div>
      <h2 class="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{{ title }}</h2>
    </div>

    <div class="space-y-4">
      <TodoItem
        v-for="t in todos"
        :key="t.id"
        :todo="t"
        variant="complete"
        @toggle="$emit('toggle', $event)"
        @delete="$emit('delete', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '@/composables/useTodos'
import TodoItem from './TodoItem.vue'
import EmptyState from './EmptyState.vue'

defineProps<{
  todos: Todo[]
  variant: 'incomplete' | 'complete'
  title: string
}>()

defineEmits<{
  (e: 'toggle' | 'delete', id: number): void
}>()
</script>
