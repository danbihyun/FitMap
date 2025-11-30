<template>
  <div class="min-h-screen flex flex-col items-center bg-pageBg text-center">
    <!-- 상단 여백: 393x852 기준 아이콘 위치 맞추기용 -->
    <div class="h-[317px]"></div>

    <!-- 아이콘 + 텍스트 영역 -->
    <section class="flex flex-col items-center">
      <!-- 아이콘 원 -->
      <div
        class="w-[100px] h-[100px] rounded-full bg-mint flex items-center justify-center shadow-md animate-pop"
      >
        <!-- ✅ Font Awesome 대신 순수 SVG 체크 아이콘 -->
        <svg class="w-20 h-20 text-white" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M20 6L9 17L4 12"
            fill="none"
            stroke="currentColor"
            stroke-width="2.0"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>

      <h1 class="mt-[25px] text-[25px] font-bold text-mint leading-tight">가입 완료!</h1>
      <p class="mt-[15px] text-[18px] font-semibold text-grayText leading-snug">
        {{ username }} 님, 환영해요
      </p>
    </section>

    <!-- 남는 공간 채우기 -->
    <div class="flex-1"></div>

    <!-- 하단 버튼: 아래에서 95px 정도 여백 -->
    <section class="w-full flex justify-center mb-[95px] px-6">
      <button
        type="button"
        class="w-full max-w-[320px] h-[60px] bg-mint text-white text-[20px] font-normal rounded-[20px] flex items-center justify-center shadow-md transition-transform transition-shadow duration-150 active:scale-95 hover:shadow-lg"
        @click="handleStart"
      >
        시작하기
      </button>
    </section>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()

// URL 쿼리에서 username 가져오기, 없으면 기본값
const username = computed(() => {
  return route.query.username || '회원'
})

const handleStart = () => {
  // 로그인 화면으로 이동
  router.push('/')
}
</script>

<style scoped></style>
