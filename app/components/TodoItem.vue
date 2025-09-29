<template>
  <div
    class="group cursor-pointer flex items-center p-6 rounded-2xl transition-all duration-500 transform active:scale-95"
    :class="wrapperClass"
    @click="emit('toggle', todo.id)"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      class="mr-5 w-7 h-7 rounded-xl focus:ring-2 transition-all duration-300 pointer-events-none"
      :class="checkboxClass"
      readonly
    >
    <span :class="textClass" class="flex-1 font-medium transition-colors text-lg">
      {{ todo.text }}
    </span>
    <button
      title="Verwijder taak"
      class="w-10 h-10 bg-red-100/90 hover:bg-red-200/90 text-red-600 hover:text-red-800 rounded-full transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-125 transform hover:rotate-12"
      @click.stop="emit('delete', todo.id)"
    >
      🗑️
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '@/composables/useTodos'

const props = defineProps<{
  todo: Todo
  variant: 'incomplete' | 'complete'
}>()

const emit = defineEmits<{
  (e: 'toggle' | 'delete', id: number): void
}>()

const wrapperClass = computed(() =>
  props.variant === 'incomplete'
    ? 'bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg border border-white/20 dark:border-slate-700/20 hover:shadow-2xl hover:scale-[1.03] hover:bg-white/90 dark:hover:bg-slate-800/90 todo-item hover:rotate-1'
    : 'bg-gradient-to-r from-emerald-400/90 to-green-500/90 dark:from-emerald-600/80 dark:to-green-700/80 backdrop-blur-sm shadow-xl border border-emerald-300/50 dark:border-emerald-500/30 hover:shadow-2xl hover:scale-[1.03] hover:-rotate-1'
)

const checkboxClass = computed(() =>
  props.variant === 'incomplete'
    ? 'text-cyan-600 dark:text-cyan-400 checkbox-custom'
    : 'text-white checkbox-custom-completed'
)

const textClass = computed(() =>
  props.variant === 'incomplete'
    ? 'text-gray-800 dark:text-slate-200 group-hover:text-gray-900 dark:group-hover:text-slate-100'
    : 'text-white dark:text-emerald-50 group-hover:text-emerald-50'
)
</script>

<style scoped>
.todo-item {
  position: relative;
  overflow: hidden;
  transform-style: preserve-3d;
}
.todo-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(6, 182, 212, 0.4), rgba(20, 184, 166, 0.4), transparent);
  transition: left 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
}
.todo-item:hover::before { left: 100%; }
.todo-item:hover { transform: perspective(1000px) rotateX(2deg) translateZ(10px); }
.todo-item:active { transform: perspective(1000px) rotateX(-2deg) translateZ(-5px) scale(0.98); }

.checkbox-custom {
  cursor: pointer;
  position: relative;
  appearance: none;
  border: 2px solid #06b6d4;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.checkbox-custom:checked {
  background: linear-gradient(135deg, #06b6d4, #14b8a6);
  border-color: transparent;
  transform: scale(1.15) rotate(360deg);
}
.checkbox-custom:checked::after {
  content: '✓';
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%) scale(1);
  color: white;
  font-weight: bold;
  font-size: 16px;
  animation: checkmark-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.checkbox-custom-completed {
  cursor: pointer;
  position: relative;
  appearance: none;
  border: 2px solid white;
  background: rgba(255, 255, 255, 0.9);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.checkbox-custom-completed:checked {
  background: linear-gradient(135deg, #10b981, #059669);
  border-color: white;
  transform: scale(1.15) rotate(-360deg);
}
.checkbox-custom-completed:checked::after {
  content: '✓';
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%) scale(1);
  color: white;
  font-weight: bold;
  font-size: 16px;
  animation: checkmark-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes checkmark-bounce {
  0% { transform: translate(-50%, -50%) scale(0) rotate(180deg); opacity: 0; }
  50% { transform: translate(-50%, -50%) scale(1.3) rotate(90deg); opacity: 0.8; }
  100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
}
</style>
