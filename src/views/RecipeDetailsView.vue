<script setup>
import { useReceptStore } from '@/stores/receptek'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const store = useReceptStore()
const route = useRoute()

const recipe = ref(null)

onMounted(() => {
  // ID alapján keresés a store-ban
  const id = route.params.id
  recipe.value = store.receptek.find(r => r.id == id)
})
</script>

<template>
  <div v-if="recipe">
    <h1 class="text-center">{{ recipe.title }}</h1>
    <img :src="recipe.image" alt="" class="img-fluid mb-3">
    <ul class="list-group">
      <li class="list-group-item"><strong>Kategória:</strong> {{ recipe.category }}</li>
      <li class="list-group-item"><strong>Elkészítési idő:</strong> {{ recipe.time }}</li>
      <li class="list-group-item"><strong>Nehézségi szint:</strong> {{ recipe.difficulty }}</li>
      <li class="list-group-item"><strong>Leírás:</strong> {{ recipe.desc }}</li>
      <li class="list-group-item"><strong>Elkészítés módja:</strong> {{ recipe.instructions }}</li>
      <!-- Bármely további tulajdonság -->
    </ul>
  </div>
  <div v-else>
    <p>Recept nem található!</p>
  </div>
</template>