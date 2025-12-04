import { createRouter, createWebHistory } from 'vue-router'

import SignupStep1 from '../components/signup/SignupStep1.vue'
import SignupStep2 from '../components/signup/SignupStep2.vue'
import SignupOk from '../components/signup/SignupOk.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import Chatbot from '../views/Chatbot.vue'
import ExerciseList from '../views/ExerciseList.vue'
import Stretching from '../views/Stretching.vue'
import Records from '../views/Records.vue'
import Stats from '../views/Stats.vue'
import Profile from '../views/Profile.vue'
import UserEdit from '../views/UserEdit.vue'

// ⭐ 지도 페이지 import
import FacilityMap from '../views/FacilityMap.vue'

// ⭐ 캘린더 페이지 import
import CalendarApp from '../views/CalendarApp.vue'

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

    // ⭐ 회원가입 2단계 (선호 운동 선택)
    {
      path: '/signup/step2',
      name: 'SignupStep2',
      component: SignupStep2,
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
    {
      path: '/user/edit',
      name: 'UserEdit',
      component: UserEdit,
    },

    // ⭐ 지도 페이지 (반드시 name은 'FacilityMap' 유지)
    {
      path: '/map',
      name: 'FacilityMap',
      component: FacilityMap,
    },

    // ⭐ 캘린더 페이지
    {
      path: '/calendar',
      name: 'CalendarApp',
      component: CalendarApp,
    },
  ],
})

export default router
