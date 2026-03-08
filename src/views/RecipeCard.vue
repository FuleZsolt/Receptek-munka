<script setup>
const props = defineProps({
  recipe: Object
})

import { useRouter } from 'vue-router'
const router = useRouter()

const goToDetails = () => {
  router.push({ name: 'details', params: { id: props.recipe.id } })
}
</script>

<template>
  <div class="card col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
    <img :src="props.recipe.image" alt="" class="card-img-top">
    <div class="card-body">
      <h3 class="card-title">{{ props.recipe.title }}</h3>
    </div>
    <div class="card-footer">
      <button @click="goToDetails" class="btn btn-success">Részletek</button>
    </div>
  </div>
</template>