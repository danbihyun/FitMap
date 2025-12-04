<!-- src/components/BottomNav.vue -->
<template>
  <nav class="bottom-nav">
    <!-- 홈 -->
    <div
      class="nav-item"
      :class="{ active: isActive('dashboard') || isActive('DashboardMain') }"
      @click="navigateTo('/dashboard')"
      title="홈"
    >
      <img :src="isActive('dashboard') || isActive('DashboardMain') ? houseFill : house" class="icon" alt="홈" />
      <span class="nav-label">홈</span>
    </div>

    <!-- 기록 -->
    <div
      class="nav-item"
      :class="{ active: isActive('CalendarApp') }"
      @click="navigateTo('/calendar')"
      title="기록"
    >
      <img :src="isActive('CalendarApp') ? calendarFill : calendar" class="icon" alt="기록" />
      <span class="nav-label">기록</span>
    </div>

    <!-- 챗봇 -->
    <div
      class="nav-item"
      :class="{ active: isActive('Chatbot') }"
      @click="navigateTo('/chatbot')"
      title="챗봇"
    >
      <img :src="isActive('Chatbot') ? chatFill : chat" class="icon" alt="챗봇" />
      <span class="nav-label">챗봇</span>
    </div>

    <!-- 마이페이지 -->
    <div
      class="nav-item"
      :class="{ active: isActive('UserEdit') }"
      @click="navigateTo('/user/edit')"
      title="프로필"
    >
      <img :src="isActive('UserEdit') ? userFill : user" class="icon" alt="프로필" />
      <span class="nav-label">마이</span>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import house from '@/assets/icons/house.svg'
import houseFill from '@/assets/icons/house-fill.svg'
import calendar from '@/assets/icons/calendar-blank.svg'
import calendarFill from '@/assets/icons/calendar-blank-fill.svg'
import chat from '@/assets/icons/chat-circle-dots.svg'
import chatFill from '@/assets/icons/chat-circle-dots-fill.svg'
import user from '@/assets/icons/user-circle.svg'
import userFill from '@/assets/icons/user-circle-fill.svg'

const route = useRoute()
const router = useRouter()

const currentRouteName = computed(() => route.name)

function isActive(routeName) {
  return currentRouteName.value === routeName
}

function navigateTo(path) {
  if (route.path !== path) {
    router.push(path)
  }
}
</script>

<style scoped>
@import '@/assets/css/bottomNav.css';
</style>
