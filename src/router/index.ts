import { createRouter, createWebHistory } from 'vue-router'
import { useLoginStore } from '@/stores/login'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: () => import('@/views/MainView.vue'),
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('@/views/UsersView.vue'),
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const loginStore = useLoginStore()
  if (to.name === 'users' && loginStore.currentUser === null) {
    next({ name: 'main' })
    return
  }
  next()
})

export default router
