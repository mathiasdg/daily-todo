<template>
  <div :class="isDark ? 'dark' : ''" class="min-h-screen transition-all duration-500">
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6 transition-all duration-500">
      <NuxtRouteAnnouncer />
      <div class="max-w-2xl mx-auto">
        <!-- Header with theme toggle -->
        <div class="flex items-center justify-between mb-8">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 dark:from-cyan-400 dark:to-teal-400 bg-clip-text text-transparent text-center tracking-tight animate-gradient-shift flex-1">
            Dagelijkse Taken
          </h1>
          <button 
          class="ml-6 p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-slate-700/20 hover:scale-110 transition-all duration-300 group hover:rotate-180"
          title="Wissel thema"
          @click="toggleDarkMode" 
          >
            <div v-if="isDark" class="text-2xl">☀️</div>
            <div v-else class="text-2xl">🌙</div>
          </button>
        </div>

        <!-- Add new todo form -->
        <form
          class="mb-8"
          @submit.prevent="addTodo"
          >
          <div class="flex gap-3 p-6 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20">
            <input 
              v-model="newTodoText" 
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

        <!-- Te Doen (Incomplete) Section -->
        <div class="mb-10">
          <TitleCard 
            :aantal="incompleteTodos.length"
            kleurPallet="oranje"
            >
            Uit te voeren
          </TitleCard>
          
          <div class="space-y-4">
            <TaskCard
              v-for="todo in incompleteTodos" 
              :key="todo.id"
              :todo="todo"
              @click="toggleTodo(todo.id)"
              @deleteTodo="deleteTodo"
            />


            <div v-if="incompleteTodos.length === 0" class="text-center py-16 celebration">
              <div class="text-8xl mb-6 animate-bounce">🎉</div>
              <div class="text-2xl font-bold text-gray-600 dark:text-slate-400 mb-3 animate-pulse">Lekker jongen!</div>
              <div class="text-lg text-gray-500 dark:text-slate-500">Alle taken zijn voltooid!</div>
            </div>
          </div>
        </div>

        <!-- Voltooid (Completed) Section -->
        <div v-if="completedTodos.length > 0">
          <TitleCard
            :aantal="completedTodos.length"
            kleurPallet="groen"
          >
            Voltooid
          </TitleCard>
          <div class="space-y-4">

            <TaskCard
              v-for="todo in completedTodos"
              :key="todo.id"
              :todo="todo"
              @click="toggleTodo(todo.id)"
              @deleteTodo="deleteTodo"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Swal from "sweetalert2";

// Reactive data
const newTodoText = ref("");
const isDark = ref(false);
const todos = ref([
	{ id: 1, text: "Boodschappen doen", completed: false },
	{ id: 2, text: "E-mails beantwoorden", completed: false },
	{ id: 3, text: "Sportoefeningen doen", completed: true },
]);

// Computed properties
const incompleteTodos = computed(() =>
	todos.value.filter((todo) => !todo.completed),
);

const completedTodos = computed(() =>
	todos.value.filter((todo) => todo.completed),
);

// Dark mode setup
onMounted(() => {
	// Check for saved theme preference or default to light mode
	isDark.value = localStorage.getItem("darkMode") === "true";
});

// Methods
const addTodo = () => {
	if (newTodoText.value.trim()) {
		const newTodo = {
			id: Date.now(),
			text: newTodoText.value.trim(),
			completed: false,
		};
		todos.value.push(newTodo);
		newTodoText.value = "";
	}
};

const toggleTodo = (id) => {
	const todo = todos.value.find((t) => t.id === id);
	if (todo) {
		todo.completed = !todo.completed;
	}
};

const deleteTodo = (id) => {
	Swal.fire({
		title: "Ben je zeker?",
		showDenyButton: true,
		showCancelButton: false,
		confirmButtonText: "Ja",
		denyButtonText: "Nee",
	}).then((result) => {
		if (result.isConfirmed) {
			Swal.fire({
				icon: "success",
				title: "Taakje verwijderd",
				toast: true,
				position: "bottom-end",
				iconColor: "green",
				showConfirmButton: false,
				timer: 1111,
				timerProgressBar: true,
			});
			todos.value = todos.value.filter((t) => t.id !== id);
		}
	});
};

const toggleDarkMode = () => {
	isDark.value = !isDark.value;
	localStorage.setItem("darkMode", isDark.value);
};

// console.log(localStorage)
</script>

<style scoped>

/* Enhanced gradient text background animation */
h1 {
  background-size: 300% 300%;
}

/* Apply enhanced floating to celebration section */
.celebration {
  animation: celebration-float 3s ease-in-out infinite;
}

@keyframes celebration-float {
  0%, 100% {
    transform: translateY(0px) scale(1);
  }
  25% {
    transform: translateY(-15px) scale(1.05);
  }
  50% {
    transform: translateY(-10px) scale(1.02);
  }
  75% {
    transform: translateY(-20px) scale(1.08);
  }
}

/* Custom scrollbar with theme support */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: rgba(6, 182, 212, 0.1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #06b6d4, #14b8a6);
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(6, 182, 212, 0.3);
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #0891b2, #0d9488);
  box-shadow: 0 4px 12px rgba(6, 182, 212, 0.5);
}

/* Dark mode scrollbar */
.dark ::-webkit-scrollbar-track {
  background: rgba(20, 184, 166, 0.1);
}

.dark ::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, #0d9488, #14b8a6);
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, #0f766e, #10b981);
}

/* Enhanced button animations */
.group:hover .group-hover\:animate-spin {
  animation: spin 1s linear infinite;
}

.group:hover .group-hover\:animate-ping {
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

/* Active state for task items */
.todo-item:active {
  transform: perspective(1000px) rotateX(-2deg) translateZ(-5px) scale(0.98);
}

/* Stagger animation for multiple items */
.space-y-4 > * {
  animation-delay: calc(var(--index, 0) * 0.1s);
}
</style>
