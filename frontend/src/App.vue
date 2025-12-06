<script setup>
import { RouterView, useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'
import { computed } from 'vue'

const route = useRoute()

// 하단바를 보여줄 페이지만 지정
const showBottomNav = computed(() => {
  return ['CalendarApp', 'HomeView', 'Chatbot', 'UserEdit'].includes(route.name)
})
</script>

<template>
  <div class="app-root">
    <div class="app-shell">
      <RouterView />
      <BottomNav v-if="showBottomNav" />
    </div>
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
  overflow: hidden;
  position: fixed;
  overscroll-behavior: none;
  -webkit-overflow-scrolling: touch;
}

#app {
  width: 100vw;
  height: 100vh;
}

.app-root {
  min-height: 100vh;
  background: #f5f7f6;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
}

.app-shell {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 430px;
  height: 100vh;
  height: 100dvh;
  background: #ffffff;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* 모바일 (PWA/앱) - 전체 화면 */
@media (max-width: 430px) {
  .app-shell {
    max-width: 100vw;
    left: 0;
    border-radius: 0;
  }
  
  .app-root {
    padding: 0;
  }
}

/* 데스크톱 - 카드 형식 */
@media (min-width: 431px) {
  .app-shell {
    left: 50%;
    transform: translateX(-50%);
    border-radius: 18px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
    max-height: 844px;
  }
}
</style>