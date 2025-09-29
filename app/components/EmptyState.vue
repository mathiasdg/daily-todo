<template>
  <div class="text-center py-16 celebration">
    <div class="text-8xl mb-6 animate-bounce">🎉</div>
    <div class="text-2xl font-bold text-gray-600 dark:text-slate-400 mb-3 animate-pulse">Lekker jongen!</div>
    <div class="text-lg text-gray-500 dark:text-slate-500">Alle taken zijn voltooid!</div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.celebration {
  animation: celebration-float 3s ease-in-out infinite;
}
@keyframes celebration-float {
  0%, 100% { transform: translateY(0px) scale(1); }
  25% { transform: translateY(-15px) scale(1.05); }
  50% { transform: translateY(-10px) scale(1.02); }
  75% { transform: translateY(-20px) scale(1.08); }
}
</style>
