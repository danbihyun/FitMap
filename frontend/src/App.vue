<script setup>
import { RouterView, useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'
import { computed } from 'vue'

const route = useRoute()
// App.vue 의 역할은 전체 툴 역할을 하는 것으로
// 라우터 뷰와 하단 네비게이션 바를 포함
// 로그인, 회원가입 페이지에서는 하단바 숨기기
const hideBottomNav = computed(() => {
  return ['Login', 'SignupStep1', 'SignupStep2', 'SignupOk'].includes(route.name)
})
</script>

<template>
  <div class="app-wrapper">
    <RouterView />
    <BottomNav v-if="!hideBottomNav" />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100vw;
  height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #f5f5f5;
  overflow: hidden;
}

#app {
  width: 100vw;
  height: 100vh;
}

.app-wrapper {
  width: 100vw;
  height: 100vh;
  max-width: 430px;
  margin: 0 auto;
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  overflow: hidden;
  background: white;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.1);
}

@media (max-width: 430px) {
  .app-wrapper {
    max-width: 100vw;
    box-shadow: none;
  }
}
</style>