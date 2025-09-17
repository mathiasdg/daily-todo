<template>
    <div class="flex items-center gap-3 mb-6">
        <div
            class="w-10 h-10 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-r"
            :class="{
                'from-amber-400 to-orange-500 dark:from-amber-300 dark:to-orange-400': kleurPallet === 'oranje',
                'from-emerald-400 to-green-500 dark:from-emerald-300 dark:to-green-400': kleurPallet === 'groen'
            }"
        >
            <span class="text-white text-sm font-bold">{{ aantal }}</span>
        </div>
        <h2 class="text-2xl font-bold text-gray-700 dark:text-slate-300">
            <slot />
        </h2>
    </div>
</template>

<script setup>
defineProps({
	aantal: Number,
	kleurPallet: String,
});
</script>
