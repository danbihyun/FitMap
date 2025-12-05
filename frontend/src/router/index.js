import { createRouter, createWebHistory } from 'vue-router'

import SignupStep1 from '../components/signup/SignupStep1.vue'
import SignupOk from '../components/signup/SignupOk.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import Chatbot from '../views/Chatbot.vue'
import ExerciseList from '../views/ExerciseList.vue'
import Stretching from '../views/Stretching.vue'
import Records from '../views/Records.vue'
import Stats from '../views/Stats.vue'
import Profile from '../views/Profile.vue'
import FindId from '../views/FindId.vue'
import FindPw from '../views/FindPw.vue'
import ResetPw from '../views/ResetPw.vue'

// ⭐ 지도 페이지 import
import FacilityMap from '../views/FacilityMap.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // ⭐ 기본("/") → 로그인
    {
      path: '/',
      redirect: '/login',
    },

    // ⭐ 로그인
    {
      path: '/login',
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

    // ⭐ 로그인 성공 테스트
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
    },

    // ⭐ 챗봇
    {
      path: '/chatbot',
      name: 'Chatbot',
      component: Chatbot,
    },

    {
      path: '/exercise',
      name: 'ExerciseList',
      component: ExerciseList,
    },
    {
      path: '/stretch',
      name: 'Stretching',
      component: Stretching,
    },
    {
      path: '/records',
      name: 'Records',
      component: Records,
    },
    {
      path: '/stats',
      name: 'Stats',
      component: Stats,
    },
    {
      path: '/profile',
      name: 'Profile',
      component: Profile,
    },

    // ⭐ 지도 페이지 (반드시 name은 'FacilityMap' 유지)
    {
      path: '/map',
      name: 'FacilityMap',
      component: FacilityMap,
    },

    // ⭐ 아이디 찾기
    {
      path: '/find-id',
      name: 'FindId',
      component: FindId,
    },

    // ⭐ 비밀번호 찾기
    {
      path: '/find-pw',
      name: 'FindPw',
      component: FindPw,
    },

    // ⭐ 비밀번호 재설정
    {
      path: '/reset-pw/:id',
      name: 'ResetPw',
      component: ResetPw,
    },
  ],
})

export default router
