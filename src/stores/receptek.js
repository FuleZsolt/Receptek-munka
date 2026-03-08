import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useReceptStore = defineStore('receptek', () => {
  const receptek = ref([])
  // const doubleCount = computed(() => count.value * 2)
  
  return { receptek, }
})
