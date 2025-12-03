<!-- src/components/BottomNav.vue -->
<template>
  <nav class="bottom-nav">
    <div class="nav-item" @click="go('/')">
      <img :src="current === 'home' ? houseFill : house" class="icon"/>
      홈
    </div>

    <div class="nav-item" @click="go('/calendar')">
      <img :src="current === 'calendar' ? calendarFill : calendar" class="icon"/>
      달력
    </div>

    <div class="nav-item" @click="go('/chatbot')">
      <img :src="current === 'chatbot' ? chatFill : chat" class="icon"/>
      챗봇
    </div>

    <div class="nav-item" @click="go('/profile')">
      <img :src="current === 'profile' ? userFill : user" class="icon"/>
      마이
    </div>
  </nav>
</template>

<script setup>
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

const current = route.name

function go(path) {
  router.push(path)
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 80px;
  background: #89D5C9;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 -4px 14px rgba(0,0,0,0.15);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 11px;
  color: white;
}

.icon {
  width: 30px;
  height: 30px;
}
</style>
