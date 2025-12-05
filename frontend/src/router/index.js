import { createRouter, createWebHistory } from 'vue-router'

import Splash from '../views/Splash.vue'
import SignupStep1 from '../components/signup/SignupStep1.vue'
import SignupStep2 from '../components/signup/SignupStep2.vue'
import SignupOk from '../components/signup/SignupOk.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import Chatbot from '../views/Chatbot.vue'
import ExerciseList from '../views/ExerciseList.vue'
import Stretching from '../views/Stretching.vue'
import Stats from '../views/Stats.vue'
import FindId from '../views/FindId.vue'
import FindPw from '../views/FindPw.vue'
import ResetPw from '../views/ResetPw.vue'
import CalendarApp from '../views/CalendarApp.vue'
import UserEdit from '../views/UserEdit.vue'

// ⭐ 지도 페이지 import
import FacilityMap from '../views/FacilityMap.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    // ⭐ 기본("/") → 스플래시
    {
      path: '/',
      name: 'Splash',
      component: Splash,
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

    // ⭐ 회원가입 Step2 (운동 선호도 선택)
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

    // ⭐ 캘린더
    {
      path: '/calendar',
      name: 'CalendarApp',
      component: CalendarApp,
    },

    // ⭐ 회원정보수정
    {
      path: '/user-edit',
      name: 'UserEdit',
      component: UserEdit,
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
      path: '/stats',
      name: 'Stats',
      component: Stats,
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
