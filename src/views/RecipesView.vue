<script setup>
import { useReceptStore } from '@/stores/receptek'
import RecipeCard from './RecipeCard.vue'

const store = useReceptStore()
</script>

<template>
  <h1 class="text-center"></h1>
  <div class="row">
    <!-- minden receptet a gyerek komponens jelenít meg -->
    <RecipeCard v-for="r in store.receptek" :key="r.id" :recipe="r" />
  </div>
</template>