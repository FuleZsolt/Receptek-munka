import { createRouter, createWebHistory } from 'vue-router'
import RecipesView from '@/views/RecipesView.vue'
import DetailsView from '@/views/RecipeDetailsView.vue'

const routes = [
  { path: '/', name: 'home', component: RecipesView },
  { path: '/details/:id?', name: 'details', component: DetailsView, props: true },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router