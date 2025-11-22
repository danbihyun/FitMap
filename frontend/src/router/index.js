import { createRouter, createWebHistory } from 'vue-router'

import SignupStep1 from '../components/signup/SignupStep1.vue'
import SignupOk from '../components/signup/SignupOk.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // ⭐ 기본("/") → 로그인
    {
      path: '/',
      name: 'Login',
      component: LoginView,
    },

    // ⭐ 회원가입 시작
    {
      path: '/signup',
      name: 'SignupStep1',
      component: SignupStep1,
    },

    // ⭐ 회원가입 완료
    {
      path: '/signup/ok',
      name: 'SignupOk',
      component: SignupOk,
    },

    // ⭐ 로그인 성공 테스트용 페이지
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
    }
  ],
})

export default router
