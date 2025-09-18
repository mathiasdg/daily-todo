<template>
  <div
    :class="[
      'group cursor-pointer flex items-center p-6 backdrop-blur-sm rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-[1.03] transform active:scale-95',
      todo.completed
        ? 'bg-gradient-to-r from-emerald-400/90 to-green-500/90 dark:from-emerald-600/80 dark:to-green-700/80 border border-emerald-300/50 dark:border-emerald-500/30 hover:-rotate-1'
        : 'bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/20 hover:bg-white/90 dark:hover:bg-slate-800/90 hover:rotate-1 todo-item'
    ]"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      :class="todo.completed ? 'checkbox-custom-completed' : 'checkbox-custom'"
      class="mr-5 w-7 h-7 rounded-xl focus:ring-2 transition-all duration-300 pointer-events-none"
    >
    <span
      :class="[
        'flex-1 font-medium transition-colors text-lg',
        todo.completed
          ? 'text-white dark:text-emerald-50 group-hover:text-emerald-50'
          : 'text-gray-800 dark:text-slate-200 group-hover:text-gray-900 dark:group-hover:text-slate-100'
      ]"
    >
      {{ todo.text }}
    </span>
    <DeleteButton
      @click.stop="$emit('deleteTodo', todo.id);"
    />

  </div>
</template>

<script setup>
defineEmits(["deleteTodo"]);
defineProps({
	todo: Object,
});
</script>

<style scoped>
/* Todo item shine effect with enhanced animation */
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

.todo-item:hover::before {
  left: 100%;
}

/* Enhanced 3D effect on hover */
.todo-item:hover {
  transform: perspective(1000px) rotateX(2deg) translateZ(10px);
}

/* Custom checkbox styling for incomplete tasks */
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
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  color: white;
  font-weight: bold;
  font-size: 16px;
  animation: checkmark-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Custom checkbox styling for completed tasks */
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
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  color: white;
  font-weight: bold;
  font-size: 16px;
  animation: checkmark-bounce 1.1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes checkmark-bounce {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0.3;
  }
  50% {
    transform: translate(-50%, -50%) scale(3);
    opacity: 0.8;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}
</style>
