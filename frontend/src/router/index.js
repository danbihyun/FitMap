import { createRouter, createWebHistory } from 'vue-router'
import SignupStep1 from '../components/signup/SignupStep1.vue'
import SignupOk from '../components/signup/SignupOk.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'signup1',
      component: SignupStep1,
    },
    {
      path: '/signup/ok',
      name: 'SignupOk',
      component: SignupOk,
    },
  ],
})

export default router
