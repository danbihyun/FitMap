<template>
  <div class="splash-wrap" :class="{ fadeOut: isFinished }">
    <div class="splash-container">
      <!-- 사람 이미지 -->
      <img :src="logoImg" class="splash-logo" />

      <!-- 글자 이미지 -->
      <img :src="textImg" class="splash-text" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const logoImg = "/images/hbx.png"
const textImg = "/images/fitmapx.png"
const isFinished = ref(false)

// 1.5초 후 페이드아웃 + 로그인 페이지 이동
onMounted(() => {
  setTimeout(() => {
    isFinished.value = true
    
    // 페이드아웃 애니메이션 완료 후 이동 (0.8초)
    setTimeout(() => {
      router.push('/login')
    }, 800)
  }, 1500)
})
</script>

<style scoped>
/* 전체 배경 */
.splash-wrap {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(#89D5C9, #C4C4C4);
  transition: opacity 0.8s ease;
  opacity: 1;
}

/* 페이드아웃 */
.fadeOut {
  opacity: 0;
}

/* 스플래시 전체를 하나의 박스로 만들기 */
.splash-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 60vw;
  max-width: 320px;
  min-width: 180px;
}

/* 로고 fadeIn*/
.splash-logo {
  width: 100%;
  height: auto;
  margin-bottom: 20px;
  animation: fadeIn 1s ease forwards;
}

/* 텍스트 이미지 fadeUp*/
.splash-text {
  width: 80%;
  height: auto;
  animation: fadeUp 1s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeUp {
  0%   { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
