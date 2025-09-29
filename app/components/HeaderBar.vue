<template>
  <div class="flex items-center justify-between mb-8">
    <h1 class="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent text-center tracking-tight animate-gradient-shift flex-1">
      Dagelijkse Taken
    </h1>
    <button
      class="ml-6 p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-slate-700/20 hover:scale-110 transition-all duration-300 group hover:rotate-180"
      title="Wissel thema"
      @click="toggle"
    >
      <div v-if="isDark" class="text-2xl">☀️</div>
      <div v-else class="text-2xl">🌙</div>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useDarkMode } from '@/composables/useDarkMode'
const { isDark, toggle } = useDarkMode()
</script>

<style scoped>
h1 { background-size: 300% 300%; }
</style>
