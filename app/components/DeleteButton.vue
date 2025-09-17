<template>
    <button 
    title="Verwijder taak"
    class="w-10 h-10 bg-red-100/90 hover:bg-red-200/90 text-red-600 hover:text-red-800 rounded-full transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-125 transform hover:rotate-12"
    @click.stop="$emit('deleteTodo', id);" 
    >
    🗑️
    </button>
</template>

<script setup>
defineProps({
	id: Number,
});
</script>
