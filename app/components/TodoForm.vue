<template>
  <form class="mb-8" @submit.prevent="onSubmit">
    <div class="flex gap-3 p-6 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20">
      <input
        v-model="text"
        type="text"
        placeholder="Taakje toevoegen..."
        class="flex-1 px-4 py-3 bg-white/50 dark:bg-slate-700/50 border border-gray-200/50 dark:border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 placeholder:text-gray-400 dark:placeholder:text-slate-400 text-gray-800 dark:text-slate-200"
        required
      >
      <button
        type="submit"
        class="px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 dark:from-cyan-400 dark:to-teal-500 text-white rounded-xl hover:from-cyan-600 hover:to-teal-700 dark:hover:from-cyan-300 dark:hover:to-teal-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-110 font-medium group"
      >
        <span class="group-hover:animate-spin inline-block">➕</span>
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const emit = defineEmits<{ (e: 'add', text: string): void }>()
const text = ref('')

function onSubmit() {
  const trimmed = text.value.trim()
  if (!trimmed) return
  emit('add', trimmed)
  text.value = ''
}
</script>
