<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
    <NuxtRouteAnnouncer />
    <div class="max-w-2xl mx-auto">
      <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8 text-center tracking-tight">
        Dagelijkse Todo
      </h1>
      
      <!-- Add new todo form -->
      <form @submit.prevent="addTodo" class="mb-8">
        <div class="flex gap-3 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20">
          <input 
            v-model="newTodoText" 
            type="text" 
            placeholder="Voeg nieuwe taak toe..." 
            class="flex-1 px-4 py-3 bg-white/50 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-transparent transition-all duration-200 placeholder:text-gray-400"
            required
          >
          <button 
            type="submit" 
            class="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
          >
            ➕ Toevoegen
          </button>
        </div>
      </form>

      <!-- Niet Klaar (Incomplete) Section -->
      <div class="mb-10">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
            <span class="text-white text-sm font-bold">{{ incompleteTodos.length }}</span>
          </div>
          <h2 class="text-2xl font-bold text-gray-700">Niet Klaar</h2>
        </div>
        <div class="space-y-3">
          <div 
            v-for="todo in incompleteTodos" 
            :key="todo.id" 
            class="group flex items-center p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:bg-white/90 todo-item"
          >
            <input 
              type="checkbox" 
              :checked="todo.completed" 
              @change="toggleTodo(todo.id)" 
              class="mr-4 w-6 h-6 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-400/50 transition-all duration-200 checkbox-custom"
            >
            <span class="flex-1 text-gray-800 font-medium group-hover:text-gray-900 transition-colors">{{ todo.text }}</span>
            <div class="w-3 h-3 bg-orange-400 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div v-if="incompleteTodos.length === 0" class="text-center py-12">
            <div class="text-6xl mb-4">🎉</div>
            <div class="text-xl font-semibold text-gray-600 mb-2">Geweldig werk!</div>
            <div class="text-gray-500">Alle taken zijn voltooid!</div>
          </div>
        </div>
      </div>

      <!-- Klaar (Completed) Section -->
      <div v-if="completedTodos.length > 0">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
            <span class="text-white text-sm font-bold">{{ completedTodos.length }}</span>
          </div>
          <h2 class="text-2xl font-bold text-green-600">Klaar</h2>
        </div>
        <div class="space-y-3">
          <div 
            v-for="todo in completedTodos" 
            :key="todo.id" 
            class="group flex items-center p-5 bg-gradient-to-r from-green-50/80 to-emerald-50/80 backdrop-blur-sm rounded-2xl shadow-lg border border-green-200/30 transition-all duration-500 slide-down hover:shadow-xl hover:scale-[1.02]"
          >
            <input 
              type="checkbox" 
              :checked="todo.completed" 
              @change="toggleTodo(todo.id)" 
              class="mr-4 w-6 h-6 text-green-600 rounded-lg focus:ring-2 focus:ring-green-400/50 transition-all duration-200 checkbox-custom"
            >
            <span class="flex-1 text-green-700/80 line-through font-medium group-hover:text-green-700 transition-colors">{{ todo.text }}</span>
            <div class="w-3 h-3 bg-green-400 rounded-full opacity-60 mr-3"></div>
            <button 
              @click="deleteTodo(todo.id)" 
              class="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-500 hover:text-red-700 rounded-full transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-110"
              title="Verwijder taak"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Reactive data
const newTodoText = ref('')
const todos = ref([
  { id: 1, text: 'Boodschappen doen', completed: false },
  { id: 2, text: 'Email beantwoorden', completed: false },
  { id: 3, text: 'Sport oefeningen', completed: true },
])

// Computed properties
const incompleteTodos = computed(() => 
  todos.value.filter(todo => !todo.completed)
)

const completedTodos = computed(() => 
  todos.value.filter(todo => todo.completed)
)

// Methods
const addTodo = () => {
  if (newTodoText.value.trim()) {
    const newTodo = {
      id: Date.now(),
      text: newTodoText.value.trim(),
      completed: false
    }
    todos.value.push(newTodo)
    newTodoText.value = ''
  }
}

const toggleTodo = (id) => {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

const deleteTodo = (id) => {
  todos.value = todos.value.filter(t => t.id !== id)
}
</script>

<style scoped>
/* Slide down animation for completed items */
.slide-down {
  animation: slideDown 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes slideDown {
  from {
    transform: translateY(-30px) scale(0.95);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

/* Todo item hover effects */
.todo-item {
  position: relative;
  overflow: hidden;
}

.todo-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s;
}

.todo-item:hover::before {
  left: 100%;
}

/* Custom checkbox styling */
.checkbox-custom {
  cursor: pointer;
  position: relative;
  appearance: none;
  border: 2px solid #e5e7eb;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.checkbox-custom:checked {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-color: transparent;
  transform: scale(1.1);
}

.checkbox-custom:checked::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  color: white;
  font-weight: bold;
  font-size: 14px;
  animation: checkmark 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes checkmark {
  0% {
    transform: translate(-50%, -50%) scale(0) rotate(180deg);
    opacity: 0;
  }
  100% {
    transform: translate(-50%, -50%) scale(1) rotate(0deg);
    opacity: 1;
  }
}

/* Glassmorphism effect enhancement */
@supports (backdrop-filter: blur()) {
  .bg-white\/80 {
    backdrop-filter: blur(10px);
  }
  
  .bg-gradient-to-r.from-green-50\/80 {
    backdrop-filter: blur(8px);
  }
}

/* Pulse animation for add button */
@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
  }
}

/* Floating animation for completed celebration */
@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Apply floating to celebration emoji */
div:has(div:contains("🎉")) {
  animation: float 2s ease-in-out infinite;
}

/* Gradient text animation */
@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

h1 {
  background-size: 200% 200%;
  animation: gradient-shift 4s ease infinite;
}

/* Smooth transitions */
.transition-all {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}
</style>
