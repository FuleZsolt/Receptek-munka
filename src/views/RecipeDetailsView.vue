<script setup>
import { useReceptStore } from '@/stores/receptek'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

const store = useReceptStore()
const route = useRoute()

const id = route.params.id
const recipe = ref(null)

if (id) {
  recipe.value = store.receptek.find(r => r.id == id)
}
</script>

<template>

  <div v-if="!id">
    <p>Részletek a kártyáknál érhetőek el.</p>
  </div>

  <div v-else-if="recipe">
    <h1 class="text-center">{{ recipe.title }}</h1>
    <img :src="'../public/' + recipe.image" class="img-fluid mb-3">

    <ul class="list-group">
      <li class="list-group-item"><strong>Kategória:</strong> {{ recipe.category }}</li>
      <li class="list-group-item"><strong>Elkészítési idő:</strong> {{ recipe.time }}</li>
      <li class="list-group-item"><strong>Nehézség:</strong> {{ recipe.difficulty }}</li>
      <li class="list-group-item"><strong>Leírás:</strong> {{ recipe.desc }}</li>
      <li class="list-group-item"><strong>Elkészítés:</strong> {{ recipe.instructions }}</li>
    </ul>
  </div>

  <div v-else>
    <p>A recept nem található!</p>
  </div>

</template>

<style scoped>
p {
  text-align: center;
  font-size: 3rem;
  color: red;
}
</style>