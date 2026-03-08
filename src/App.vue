<script setup>
import NavView from './components/NavView.vue'
import { RouterView } from 'vue-router'
import axios from 'axios'
import { useReceptStore } from './stores/receptek'
import { onMounted } from 'vue'

const store = useReceptStore()

onMounted(async () => {
  try {
    const resp = await axios.get('http://localhost:3000/recipes')
    store.receptek = resp.data
  } catch (err) {
    console.error("Hiba a receptek betöltésekor:", err)
  }
})
</script>

<template>
  <NavView />

  <!-- Az aktuális route tartalma -->
  <div class="container mt-3">
    <RouterView />
  </div>
</template>