import './assets/base.css'
import './assets/main.css'
import './assets/css/facilityMap.css'
import './assets/css/bottomNav.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

// 카카오맵 스크립트 로드 대기 후 마운트
const mountApp = () => {
  app.mount('#app')
}

// 카카오맵 스크립트가 이미 로드되었으면 즉시 마운트, 아니면 대기
if (window.kakaoMapsLoaded && typeof window.kakao !== 'undefined') {
  mountApp()
} else {
  // 카카오맵 스크립트 로드 완료를 기다림
  window.mountVueApp = mountApp
  // 최대 5초 대기 후 강제 마운트
  setTimeout(() => {
    if (!document.getElementById('app').__vue_app__) {
      console.warn('⚠️ 카카오맵 스크립트 로드를 기다리지 않고 Vue 앱을 마운트합니다.')
      mountApp()
    }
  }, 5000)
}
