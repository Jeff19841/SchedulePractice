import { createRouter, createWebHistory } from 'vue-router'
import hw from '@/views/hw.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'hw',
      component: hw,
    },
  ],
})

export default router
