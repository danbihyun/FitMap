<style scoped>
.drag-handle {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 16px;

  width: 101px;
  height: 5px;

  background: #d0ede8;
  border-radius: 5px;

  cursor: pointer;
}

.map-btn {
  position: absolute;
  right: 20px;
  bottom: 95px;
  z-index: 9999;
  cursor: pointer;
  background: transparent;
  border: none;
  padding: 0;
}

/* 요일 박스 */
.day-box {
  width: 28px;
  text-align: center;
  font-family: Pretendard;
  font-size: 18px;
  color: #ffffff;
  font-weight: 400;
  position: relative;
}

/* 날짜 박스 */
.date-box {
  width: 28px;
  text-align: center;
  font-family: Pretendard;
  font-size: 18px;
  color: #ffffff;
  font-weight: 600;
}

/* 오늘 날짜 */
.date-active {
  color: #ffffff;
}

/* 하이라이트 뒤 원형 */
.highlight-bg {
  position: absolute;
  width: 38px;
  height: 38px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.18);
  z-index: 1;
}

/* 하이라이트 받은 요일 색 */
.highlight-text {
  color: #89d5c9 !important;
  font-weight: 600;
}

.today-guide {
  position: absolute;
  top: -48px; /* 시트 내부 기준 위치로 조정 */
  left: 50%;
  transform: translateX(-50%);

  font-family: 'Pretendard';
  font-weight: 500;
  font-size: 13px;
  line-height: 13px;

  white-space: nowrap;
  letter-spacing: 0.05em;
  color: #ffffff;
}

.down-arrow {
  position: absolute;
  top: -30px; /* today-guide 아래로 자연스럽게 */
  left: 50%;
  transform: translateX(-50%);

  width: 20px;
  height: 20px;

  animation: downBounce 1.6s ease-in-out infinite;
  filter: drop-shadow(0 4px 4px rgba(255, 255, 255, 0.4));
}

@keyframes downBounce {
  0% {
    transform: translate(-50%, 0);
  }
  50% {
    transform: translate(-50%, 6px);
  }
  100% {
    transform: translate(-50%, 0);
  }
}

/* 아래로 잔상 남기며 이동하는 애니메이션 */
@keyframes downBounce {
  0% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
  40% {
    transform: translateX(-50%) translateY(6px);
    opacity: 0.6; /* 잔상 느낌 */
  }
  100% {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}

.today-guide,
.down-arrow {
  transition: opacity 0.35s ease;
}

[v-show='false'] {
  opacity: 0;
}
[v-show='true'] {
  opacity: 1;
}

/* 연동하는 운동 목표 부분 */
.today-date {
  position: absolute;
  top: 278px;
  left: 50%;
  transform: translateX(-50%); /* 정확히 중앙으로 */

  width: 152px;
  height: 24px;

  font-family: 'Inter';
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 24px;
  text-align: center;

  color: #ffffff;
  white-space: nowrap; /* 날짜가 한 줄 유지되도록 */
}

.goal-icon {
  position: absolute;
  left: 25px;
  top: 332px;
  width: auto;
  height: auto;
}
.goal-text {
  position: absolute;
  left: 80px;
  top: 356px;
  transform: translateY(-50%); /* 텍스트 중심 기준으로 정확히 중앙정렬 */

  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 20px;
  line-height: 20px;
  color: #ffffff;

  white-space: nowrap;
}
.goal-time {
  position: absolute;
  right: 25px;
  top: 356px;

  transform: translateY(-50%);

  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 45px;
  line-height: 61px;
  color: #ffffff;

  white-space: nowrap;
}

.goal-divider {
  position: absolute;
  top: 397px;

  left: 50%;
  transform: translateX(-50%);

  width: calc(100% - 50px); /* 좌우 여백 25px씩 */
  border-bottom: 1px solid #72c5b8;
}

.total-excer-icon {
  position: absolute;
  left: 30px;
  top: 400px;

  width: auto;
  height: auto;
}
.total-excer-icon {
  position: absolute;
  left: 30px;
  top: 400px;
  width: auto;
  height: auto;
  background: #89d5c9;
  border-radius: 12px;
}
.total-excer-label {
  position: absolute;
  left: 78px;
  top: 410px;

  font-weight: 500;
  font-size: 18px;
  line-height: 22px;

  color: #ffffff;
  white-space: nowrap;
}
.total-excer-value {
  position: absolute;
  right: 31px;
  top: 394px;

  font-weight: 600;
  font-size: 35px;
  line-height: 48px;

  color: #ffffff;
  white-space: nowrap;
}

.kcal-icon {
  position: absolute;
  left: 30px;
  top: 460px;
  width: auto;
  height: auto;

  background: #89d5c9;
  border-radius: 12px;
}
.kcal-label {
  position: absolute;
  left: 78px;
  top: 470px;

  font-weight: 500;
  font-size: 18px;
  line-height: 22px;

  color: #ffffff;
  white-space: nowrap;
}
.kcal-value {
  position: absolute;
  right: 30px;
  top: 454px;

  width: 180px;
  height: 48px;

  font-weight: 600;
  font-size: 35px;
  line-height: 48px;
  text-align: right;

  color: #ffffff;
  white-space: nowrap;
}

/* --------------- 날씨 아이콘 --------------- */
.icon-front,
.icon-back {
  position: absolute;
  width: auto;
  height: auto;
}

.icon-back {
  opacity: 0.4;
  filter: blur(3px) brightness(0.8);
  transform: scale(0.96);
  left: 4px;
  top: 4px;
}

.icon-front {
  filter: drop-shadow(2px 0px 4px rgba(0, 0, 0, 0.25));
  animation: float 2.2s ease-in-out infinite;
  left: 0;
  top: 0;
}

.temp {
  z-index: 3;
  position: relative;
}

/* 둥둥 애니메이션 */
@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
  100% {
    transform: translateY(0);
  }
}

.divider-line {
  position: absolute;
  top: 174px;
  left: 50%;
  transform: translateX(-50%);
  width: 353px;
  height: 0;
  border-bottom: 1px solid #d0ede8;
}

.horizontal-scroll {
  overflow-x: auto;
  overflow-y: visible;
  white-space: nowrap;
  scrollbar-width: none;
}
.horizontal-scroll::-webkit-scrollbar {
  display: none;
}

.reco-card {
  width: 190px;
  height: 200px;
  position: relative;
  background: transparent;
  border-radius: 15px;
  margin-left: 15px;
  flex-shrink: 0;
  display: inline-block;

  margin-top: 4px;
  margin-bottom: 10px;
  margin-left: 15px;
  position: relative;
}

.reco-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #d0ede8;
  border-radius: 15px;
  box-shadow: 3px 4px 6.5px rgba(153, 218, 208, 0.65);
  filter: blur(2.5px);
  z-index: 0;
}

/* 카드 내부 제목 */
.card-title {
  position: absolute;
  left: 15px;
  top: 20px;

  width: 161px;
  height: 15px;

  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 12px;
  line-height: 15px;
  text-align: center;
  color: #000000;
}

.card-title .highlight {
  color: #005346;
  font-weight: 600;
}

.card-line {
  position: absolute;
  width: 170px;
  height: 0;
  left: 10px;
  top: 50px;
  border-bottom: 1px solid #b4e0d9;
}

.card-hash {
  position: absolute;
  width: 10px;
  height: 10px;
  left: 15px;
}

.card-item {
  position: absolute;
  width: 120px;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 12px;
  line-height: 15px;
  color: #000000;
  left: 30px;
}

/* 텍스트 */
.item-1 {
  top: 65px;
}
.item-2 {
  top: 100px;
}
.item-3 {
  top: 135px;
}
.item-4 {
  top: 170px;
}

/* 아이콘 */
.hash-1 {
  top: 68px;
}
.hash-2 {
  top: 103px;
}
.hash-3 {
  top: 138px;
}
.hash-4 {
  top: 173px;
}

/* Tip 멘트 */
.tip-ment {
  position: absolute;
  left: 22px;
  top: 467px;

  width: 267px;
  height: 12px;

  font-family: 'Inter', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 10px;
  line-height: 12px;

  color: #212121;
}
</style>

<template>
  <div class="relative w-full h-full bg-[#89D5C9] overflow-hidden">
    <!-- 지도 플로팅 버튼 -->
    <button @click="goToMap" class="map-btn" type="button" aria-label="지도 보기">
      <img src="@/assets/map.png" alt="map" />
    </button>

    <!-- ========== 1. 상단 영역 ========== -->
    <section class="w-full h-[330px] relative">
        <!-- 로고 -->
        <img
          src="@/assets/icons/logo.svg"
          alt="logo"
          class="absolute"
          style="width: 100px; height: 25px; left: 15px; top: 74px"
        />

        <!-- 날짜 -->
        <div
          class="absolute text-white flex items-center"
          style="
            width: 110px;
            height: 24px;
            right: 15px;
            top: 75px;
            font-family: Pretendard;
            font-weight: 600;
            font-size: 20px;
            line-height: 24px;
          "
        >
          {{ currentYearMonth }}
        </div>
      </section>

      <section>
        <!-- 캘린더 -->
        <div class="absolute w-full left-0 right-0" style="top: 130px">
          <!-- 요일 -->
          <div class="flex justify-between px-[25px]">
            <div v-for="day in weekDays" :key="day.label" class="day-box" :class="{ relative: day.isToday }">
              <span v-if="day.isToday" class="highlight-bg"></span>
              <span :class="{ 'highlight-text relative z-[2]': day.isToday }">{{ day.label }}</span>
            </div>
          </div>

          <!-- 날짜 -->
          <div class="flex justify-between px-[25px] mt-[6px] text-white text-[18px]">
            <div v-for="date in weekDates" :key="date.date" class="date-box" :class="{ 'date-active': date.isToday }">
              {{ date.date }}
            </div>
          </div>
        </div>
      </section>

      <section>
        <p class="today-date">{{ todayLabel }}</p>
        <img src="@/assets/icons/calendar_info/goal_excer.svg" alt="goal icon" class="goal-icon" />
        <p class="goal-text">목표 운동 시간</p>
        <p class="goal-time">{{ goalExerciseTime }}분</p>

        <div class="goal-divider"></div>

        <img
          src="@/assets/icons/calendar_info/total_excer.svg"
          alt="total exercise"
          class="total-excer-icon"
        />
        <p class="total-excer-label">총 운동 시간</p>
        <p class="total-excer-value">{{ totalExerciseTime }}분</p>

        <img src="@/assets/icons/calendar_info/total_kcal.svg" alt="total kcal" class="kcal-icon" />
        <p class="kcal-label">총 칼로리</p>
        <p class="kcal-value">{{ totalCalories }}kcal</p>
      </section>

      <!-- ====================================================== -->
      <!-- ========== 2. 바텀 시트 (스크롤 업/다운 패널) ========== -->
      <div
        class="absolute left-1/2 bottom-0 w-full max-w-[430px] h-[700px] -translate-x-1/2 rounded-t-[20px] shadow-[0_-1px_9px_rgba(0,0,0,0.25)] z-10 overflow-hidden flex flex-col"
        :class="{ 'transition-transform duration-300 ease-out': !isDragging }"
        :style="{
          transform: `translate(-50%, ${sheetTranslateY}px)`,
          background: 'linear-gradient(180deg, #F4FFFD 56.25%, #CCFFF7 100%)',
        }"
        @wheel="onWheel"
      >
        <!-- 손잡이(드래그 시작 영역) -->
        <div class="drag-handle flex-shrink-0" @mousedown="onDragStart" @touchstart.passive="onDragStart"></div>

        <!-- 안내 멘트 (고정, 항상 위에 표시) -->
        <p class="today-guide flex-shrink-0" v-if="showGuide">아래로 내려 오늘의 운동 목표를 확인하세요!</p>
        <img
          v-if="showGuide"
          src="@/assets/icons/calendar_info/down-arrow.svg"
          alt="down arrow"
          class="down-arrow flex-shrink-0"
        />

        <!-- 스크롤 가능한 콘텐츠 영역 -->
        <div class="overflow-y-auto flex-1" @mousedown="onDragStart" @touchstart="onDragStart" style="-webkit-overflow-scrolling: touch;">
          <!-- 🔹 여기에 추가! (바텀시트 펼침 기준 위에서 174px) -->
          <div
            class="w-[353px] h-[0px] mx-auto border border-[#D0EDE8]"
          ></div>

          <section
            class="w-full mt-[40px] mb-6 flex items-center justify-center relative px-[18px] max-[360px]:px-[14px] max-[340px]:px-[10px]"
          >
            <!-- 전체 그룹을 중앙정렬 -->
            <div class="flex items-center justify-center">
              <!-- 좌측 아이콘 그룹 -->
              <div
                class="relative flex-shrink-0 min-w-[80px] min-h-[80px] max-[360px]:min-w-[70px] max-[360px]:min-h-[70px] max-[340px]:min-w-[60px] max-[340px]:min-h-[60px]"
              >
                <img :src="`/images/weather/${getWeatherIconBack(weatherIcon)}`" class="icon-back" @error="handleImageError" />
                <img :src="`/images/weather/${weatherIcon}.svg`" class="icon-front" @error="handleImageError" />
              </div>

              <!-- 아이콘 ↔ 온도 여백 -->
              <div class="w-[20px] max-[360px]:w-[16px] max-[340px]:w-[12px]"></div>

              <!-- 온도 -->
              <div
                class="temp text-[55px] font-medium text-slate-900 leading-none flex-shrink-0 max-[360px]:text-[48px] max-[340px]:text-[42px] max-[320px]:text-[38px]"
              >
                {{ weatherData.temperature }}°
              </div>

              <!-- 온도 ↔ 정보 여백 -->
              <div class="w-[27px] max-[360px]:w-[20px] max-[340px]:w-[16px]"></div>

              <!-- 정보 3줄 -->
              <div
                class="flex flex-col gap-[6px] text-[13px] text-slate-700 max-[360px]:text-[12px] max-[340px]:text-[11px]"
              >
                <div class="flex items-center gap-2">
                  <img
                    src="/images/weather/nowwhere.svg"
                    class="w-[20px] h-[20px] max-[360px]:w-[18px] max-[360px]:h-[18px] max-[340px]:w-[16px] max-[340px]:h-[16px]"
                  />
                  <span>{{ weatherData.location }}</span>
                </div>

                <div class="flex items-center gap-2">
                  <img
                    src="/images/weather/precipitation.svg"
                    class="w-[20px] h-[20px] max-[360px]:w-[18px] max-[360px]:h-[18px] max-[340px]:w-[16px] max-[340px]:h-[16px]"
                  />
                  <span>강수량 {{ weatherData.precipitation }}%</span>
                </div>

                
              </div>
            </div>
          </section>

          <!-- 추천 운동 카드 가로 스크롤 섹션 -->
          <section class="w-full mt-8">
            <div
              class="horizontal-scroll flex pr-6"
              ref="scrollArea"
              :style="{ paddingLeft: leftPadding + 'px' }"
              @mousedown="onCardDragStart"
              @mousemove="onCardDragMove"
              @mouseup="onCardDragEnd"
              @mouseleave="onCardDragEnd"
              @touchstart.passive="onCardTouchStart"
              @touchmove.prevent="onCardTouchMove"
              @touchend="onCardDragEnd"
            >
              <!-- 첫 번째 운동 추천 - 선호도 -->
              <div class="reco-card">
                <p class="card-title">평소에 <span class="highlight">자주 하는 운동</span>이에요</p>
                <div class="card-line"></div>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-1" />
                <p class="card-item item-1">{{ recommendations.preference[0] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-2" />
                <p class="card-item item-2">{{ recommendations.preference[1] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-3" />
                <p class="card-item item-3">{{ recommendations.preference[2] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-4" />
                <p class="card-item item-4">{{ recommendations.preference[3] }}</p>
              </div>
              <!-- 첫 번째 운동 추천 - 난이도 -->
              <div class="reco-card">
                <p class="card-title">이 정도 <span class="highlight">난이도</span>는 어때요?</p>
                <div class="card-line"></div>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-1" />
                <p class="card-item item-1">{{ recommendations.intensity[0] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-2" />
                <p class="card-item item-2">{{ recommendations.intensity[1] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-3" />
                <p class="card-item item-3">{{ recommendations.intensity[2] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-4" />
                <p class="card-item item-4">{{ recommendations.intensity[3] }}</p>
              </div>
              <!-- 첫 번째 운동 추천 - 밸런스 -->
              <div class="reco-card">
                <p class="card-title">
                  <span class="highlight">전신을 고르게 쓰는 운동</span>이에요
                </p>
                <div class="card-line"></div>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-1" />
                <p class="card-item item-1">{{ recommendations.balance[0] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-2" />
                <p class="card-item item-2">{{ recommendations.balance[1] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-3" />
                <p class="card-item item-3">{{ recommendations.balance[2] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-4" />
                <p class="card-item item-4">{{ recommendations.balance[3] }}</p>
              </div>
              <!-- 첫 번째 운동 추천 - 하이브리드 -->
              <div class="reco-card">
                <p class="card-title"><span class="highlight">시간이 없을 때</span>추천해요</p>
                <div class="card-line"></div>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-1" />
                <p class="card-item item-1">{{ recommendations.hybrid[0] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-2" />
                <p class="card-item item-2">{{ recommendations.hybrid[1] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-3" />
                <p class="card-item item-3">{{ recommendations.hybrid[2] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-4" />
                <p class="card-item item-4">{{ recommendations.hybrid[3] }}</p>
              </div>
              <!-- 첫 번째 운동 추천 - 랜덤 -->
              <div class="reco-card">
                <p class="card-title">오늘의 <span class="highlight">랜덤 운동</span>은?</p>
                <div class="card-line"></div>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-1" />
                <p class="card-item item-1">{{ recommendations.random[0] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-2" />
                <p class="card-item item-2">{{ recommendations.random[1] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-3" />
                <p class="card-item item-3">{{ recommendations.random[2] }}</p>

                <img src="@/assets/icons/card/hash.svg" class="card-hash hash-4" />
                <p class="card-item item-4">{{ recommendations.random[3] }}</p>
              </div>
            </div>
          </section>

          <!-- Tip 메시지 -->
          <div class="tip-ment pb-8">Tip. 운동기록이 많아질수록 더 다양한 추천기록을 볼 수 있어요!</div>
        </div>
      </div>

      <!-- ========== 3. 하단 네비게이션 바 ========== -->
      <BottomNav />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'
import axios from 'axios'

const router = useRouter()

// 지도 페이지로 이동
const goToMap = () => {
  router.push('/map')
}

// 날짜 관련
const today = new Date()
const currentYearMonth = computed(() => {
  return `${today.getFullYear()}년 ${today.getMonth() + 1}월`
})

const todayLabel = computed(() => {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(today)
})

const todayDateStr = computed(() => {
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const date = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${date}`
})

// 추천 운동 데이터
const recommendations = ref({
  preference: ['추천 운동종목 1', '추천 운동종목 2', '추천 운동종목 3', '추천 운동종목 4'],
  intensity: ['추천 운동종목 1', '추천 운동종목 2', '추천 운동종목 3', '추천 운동종목 4'],
  balance: ['추천 운동종목 1', '추천 운동종목 2', '추천 운동종목 3', '추천 운동종목 4'],
  hybrid: ['추천 운동종목 1', '추천 운동종목 2', '추천 운동종목 3', '추천 운동종목 4'],
  random: ['추천 운동종목 1', '추천 운동종목 2', '추천 운동종목 3', '추천 운동종목 4']
})

// 주간 캘린더 (월~일)
const weekDays = computed(() => {
  const days = ['월', '화', '수', '목', '금', '토', '일']
  const todayDay = today.getDay() // 0(일) ~ 6(토)
  const mondayOffset = todayDay === 0 ? -6 : 1 - todayDay
  
  return days.map((label, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() + mondayOffset + index)
    const isToday = date.toDateString() === today.toDateString()
    return { label, isToday }
  })
})

const weekDates = computed(() => {
  const todayDay = today.getDay()
  const mondayOffset = todayDay === 0 ? -6 : 1 - todayDay
  
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() + mondayOffset + index)
    const isToday = date.toDateString() === today.toDateString()
    return {
      date: date.getDate(),
      isToday
    }
  })
})

// 운동 데이터
const totalExerciseTime = ref(0)
const totalCalories = ref(0)
const goalExerciseTime = ref(60) // 목표 운동 시간 (기본값: 60분)

// 날씨 데이터 (공기질 제거)
const weatherData = ref({
  temperature: -22,
  skyCode: 1, // 기상청 코드 (1: 맑음, 3: 구름조금, 4: 흐림)
  location: '위치 확인 중...',
  precipitation: 23 // 강수확률
})

// 사용자 위치
const userLocation = ref({
  lat: 35.8714, // 기본값: 대구
  lon: 128.6014
})

// 기상청 코드에 맞는 아이콘 매핑
const getWeatherIcon = (code) => {
  const iconMap = {
    1: '1', // 맑음
    2: '2', // 맑음(밤)
    3: '3_5', // 구름조금(낮)
    4: '4_6', // 구름조금(밤)
    5: '3_5', // 구름많음(낮)
    6: '4_6', // 구름많음(밤)
    7: '7', // 흐림
    8: '8_10', // 소나기
    9: '9', // 비
    10: '8_10', // 가끔 비, 한때 비
    11: '11', // 눈
    12: '12', // 가끔 눈, 한때 눈
    13: '13_14_15_16', // 비 또는 눈
    14: '13_14_15_16', // 가끔 비 또는 눈
    15: '13_14_15_16', // 눈 또는 비
    16: '13_14_15_16', // 가끔 눈 또는 비
    17: '17', // 천둥번개
    18: '18_19_20', // 연무
    19: '18_19_20', // 안개
    20: '18_19_20' // 박무(연은 안개)
  }
  return iconMap[code] || '1'
}

// 아이콘 뒤 파일명 가져오기 (모두 -back으로 통일)
const getWeatherIconBack = (iconName) => {
  return `${iconName}-back.svg`
}

const weatherIcon = computed(() => getWeatherIcon(weatherData.value.skyCode))
const weatherIconBack = computed(() => getWeatherIconBack(weatherIcon.value))

// 이미지 로드 오류 처리
const handleImageError = (e) => {
  console.error('이미지 로드 실패:', e.target.src)
  // 기본 이미지로 대체
  e.target.src = '/images/weather/1.svg'
}

// 운동 데이터 로드
const loadWorkoutData = async () => {
  try {
    const userId = localStorage.getItem('user_id')
    console.log('HomeView - userId:', userId)
    console.log('HomeView - todayDateStr:', todayDateStr.value)
    
    if (!userId) {
      console.log('HomeView - userId가 없습니다')
      return
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const url = `${apiUrl}/api/workout/day?user_id=${userId}&date=${todayDateStr.value}`
    console.log('HomeView - API 요청 URL:', url)
    
    const response = await axios.get(`${apiUrl}/api/workout/day`, {
      params: {
        user_id: userId,
        date: todayDateStr.value
      }
    })

    console.log('HomeView - API 응답:', response.data)

    if (response.data && response.data.length > 0) {
      // 캘린더와 동일한 방식으로 데이터 매핑
      const workoutList = response.data.map(row => ({
        id: row.log_id,
        name: row.exercise_name || row.type_name || row.name,
        time: row.duration_min,
        calories: row.calories ?? 0,
        exercise_type_id: row.exercise_type_id
      }))

      console.log('HomeView - 매핑된 데이터:', workoutList)
      
      // 총 운동 시간 계산
      totalExerciseTime.value = workoutList.reduce((sum, item) => sum + (Number(item.time) || 0), 0)
      
      // 총 칼로리 계산
      totalCalories.value = workoutList.reduce((sum, item) => sum + (Number(item.calories) || 0), 0)
      
      console.log('HomeView - 총 운동시간:', totalExerciseTime.value)
      console.log('HomeView - 총 칼로리:', totalCalories.value)
    } else {
      console.log('HomeView - 운동 기록이 없습니다')
      totalExerciseTime.value = 0
      totalCalories.value = 0
    }
    
    // 목표 운동 시간 로드
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      const goalResponse = await axios.get(`${apiUrl}/api/goal`, {
        params: {
          user_id: userId,
          date: todayDateStr.value
        }
      })
      
      if (goalResponse.data) {
        goalExerciseTime.value = goalResponse.data.target_min || 60
        console.log('HomeView - 목표 운동 시간:', goalExerciseTime.value)
      } else {
        goalExerciseTime.value = 60
        console.log('HomeView - 목표 없음, 기본값(60분) 사용')
      }
    } catch (goalError) {
      console.warn('목표 운동 시간 로드 실패, 기본값(60분) 사용:', goalError)
      goalExerciseTime.value = 60
    }
  } catch (error) {
    console.error('운동 데이터 로드 오류:', error)
    console.error('오류 상세:', error.response?.data)
  }
}

// 추천 운동 데이터 로드
const loadRecommendations = async () => {
  try {
    const userId = localStorage.getItem('user_id')
    if (!userId) {
      console.warn('HomeView - user_id가 없습니다. 로그인이 필요합니다.')
      return
    }

    console.log('HomeView - 추천 운동 로드 시작, user_id:', userId)

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const response = await axios.get(`${apiUrl}/api/recommend/exercises`, {
      params: { user_id: userId },
      timeout: 60000 // 60초로 연장 (Python 실행이 33초 걸림)
    })

    console.log('HomeView - 추천 운동 API 응답:', response.data)

    if (response.data && response.data.recommendations) {
      recommendations.value = response.data.recommendations
      console.log('HomeView - 추천 운동 데이터 로드 완료:', recommendations.value)
    }
  } catch (error) {
    console.warn('HomeView - 추천 운동 로드 실패, 기본값 사용:', error.message)
  }
}

// 사용자 위치 가져오기
const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation을 지원하지 않는 브라우저입니다'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        userLocation.value = {
          lat: position.coords.latitude,
          lon: position.coords.longitude
        }
        console.log('HomeView - 사용자 위치 가져오기 성공:', userLocation.value)
        resolve(userLocation.value)
      },
      (error) => {
        console.warn('HomeView - 위치 가져오기 실패:', error.message)
        console.log('HomeView - 기본 위치(대구) 사용')
        // 권한 거부 시 기본값(대구) 사용
        resolve(userLocation.value)
      },
      {
        enableHighAccuracy: false, // 정확도 낮춰서 빠르게
        timeout: 10000, // 10초로 연장
        maximumAge: 300000 // 5분 이내 캐시 허용
      }
    )
  })
}

// 좌표를 주소로 변환 (카카오 API 또는 역지오코딩)
const getAddressFromCoords = async (lat, lon) => {
  try {
    const REST_KEY = 'e0e699d451a1354fe49775ae1bd795f8'
    
    // Kakao Local API를 사용한 역지오코딩
    const response = await axios.get('https://dapi.kakao.com/v2/local/geo/coord2address.json', {
      params: {
        x: lon,
        y: lat
      },
      headers: {
        'Authorization': `KakaoAK ${REST_KEY}`
      }
    })

    console.log('HomeView - 카카오 역지오코딩 응답:', response.data)

    if (response.data.documents && response.data.documents.length > 0) {
      const doc = response.data.documents[0]
      
      // 도로명주소가 있으면 우선 사용
      if (doc.road_address) {
        return doc.road_address.region_1depth_name + ' ' + 
               doc.road_address.region_2depth_name + ' ' +
               doc.road_address.region_3depth_name
      }
      
      // 지번주소 사용
      if (doc.address) {
        return doc.address.region_1depth_name + ' ' + 
               doc.address.region_2depth_name + ' ' +
               doc.address.region_3depth_name
      }
    }
  } catch (error) {
    console.error('주소 변환 오류:', error)
  }
  
  // 실패 시 좌표 표시
  return `위도 ${lat.toFixed(2)}, 경도 ${lon.toFixed(2)}`
}

// 날씨 데이터 로드
const loadWeatherData = async () => {
  try {
    // 먼저 사용자 위치 가져오기
    await getUserLocation()
    
    const { lat, lon } = userLocation.value

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const response = await axios.get(`${apiUrl}/weather/forecast`, {
      params: { lat, lon },
      timeout: 10000 // 10초 타임아웃
    })

    console.log('HomeView - 날씨 API 응답:', response.data)

    if (response.data && response.data.forecast) {
      const items = response.data.forecast
      
      // 현재 시각 데이터 추출
      const now = new Date()
      const currentHour = String(now.getHours()).padStart(2, '0') + '00'
      
      console.log('HomeView - 현재 시각:', currentHour)
      
      // SKY(하늘상태) 찾기: 1-맑음, 3-구름많음, 4-흐림
      const skyItem = items.find(item => 
        item.category === 'SKY' && 
        item.fcstTime === currentHour
      )
      console.log('HomeView - SKY(하늘상태) 데이터:', skyItem)
      
      // PTY(강수형태) 찾기: 0-없음, 1-비, 2-비/눈, 3-눈, 4-소나기
      const ptyItem = items.find(item => 
        item.category === 'PTY' && 
        item.fcstTime === currentHour
      )
      console.log('HomeView - PTY(강수형태) 데이터:', ptyItem)
      
      // TMP(온도) 찾기
      const tmpItem = items.find(item => 
        item.category === 'TMP' && 
        item.fcstTime === currentHour
      )
      console.log('HomeView - TMP(온도) 데이터:', tmpItem)
      
      // POP(강수확률) 찾기
      const popItem = items.find(item => 
        item.category === 'POP' && 
        item.fcstTime === currentHour
      )
      console.log('HomeView - POP(강수확률) 데이터:', popItem)

      // 날씨 코드 결정
      let weatherCode = 1
      const pty = ptyItem ? parseInt(ptyItem.fcstValue) : 0
      const sky = skyItem ? parseInt(skyItem.fcstValue) : 1
      
      console.log('HomeView - 파싱된 값 | PTY:', pty, '| SKY:', sky)
      
      if (pty > 0) {
        // 강수형태가 있으면 우선
        if (pty === 1) weatherCode = 9 // 비
        else if (pty === 2) weatherCode = 13 // 비/눈
        else if (pty === 3) weatherCode = 11 // 눈
        else if (pty === 4) weatherCode = 8 // 소나기
        console.log('HomeView - 강수형태 있음 → weatherCode:', weatherCode)
      } else {
        // 강수형태 없으면 하늘상태로 결정
        if (sky === 1) weatherCode = 1 // 맑음
        else if (sky === 3) weatherCode = 3 // 구름조금
        else if (sky === 4) weatherCode = 7 // 흐림
        console.log('HomeView - 하늘상태로 결정 → weatherCode:', weatherCode)
      }

      // 주소 가져오기
      const locationText = await getAddressFromCoords(lat, lon)

      const precipitationValue = popItem ? parseInt(popItem.fcstValue) : 0
      console.log('HomeView - 강수확률 최종값:', precipitationValue + '%')

      weatherData.value = {
        temperature: tmpItem ? parseInt(tmpItem.fcstValue) : -22,
        skyCode: weatherCode,
        location: locationText,
        precipitation: precipitationValue
      }

      console.log('HomeView - 최종 날씨 데이터:', weatherData.value)
    }
  } catch (error) {
    console.error('날씨 데이터 로드 오류:', error)
    console.error('오류 상세:', error.response?.data)
    // 오류 시 기본 위치명 설정
    weatherData.value.location = '위치 정보 없음'
  }
}

// 바텀시트가 아래로 내려갈 최대 거리 (화면 크기에 따라 동적 계산)
// 모바일(800px 이하): 최대 올림 240px, 최대 내림 590px, 초기값 240px
// 데스크톱(800px 초과): 최대 올림 120px, 최대 내림 640px, 초기값 120px
const isMobile = computed(() => window.innerHeight <= 800)
const maxUpOffset = computed(() => isMobile.value ? 240 : 120)
const collapsedOffset = computed(() => isMobile.value ? 590 : 640)
const initialOffset = computed(() => isMobile.value ? 240 : 120)

// 현재 translateY 값 (모바일: 240 초기, 데스크톱: 120 초기)
const sheetTranslateY = ref(240)

// 초기 로드 시 디바이스에 따라 초기값 설정
onMounted(() => {
  if (!isMobile.value) {
    sheetTranslateY.value = 120
  }
})

// 디바이스 크기 변경 감지
let resizeTimeout
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout)
  resizeTimeout = setTimeout(() => {
    if (isMobile.value) {
      sheetTranslateY.value = 240
    } else {
      sheetTranslateY.value = 120
    }
  }, 100)
})

// 드래그 상태
const isDragging = ref(false)
let startY = 0
let startOffset = 0

const showGuide = computed(() => sheetTranslateY.value === 0)

const getClientY = (e) => {
  if ('touches' in e && e.touches?.length > 0) {
    return e.touches[0].clientY
  }
  return e.clientY
}

const onDragStart = (e) => {
  isDragging.value = true
  startY = getClientY(e)
  startOffset = sheetTranslateY.value
}

const onDragMove = (e) => {
  if (!isDragging.value) return

  // 스크롤과 충돌 방지
  if (e.cancelable) {
    e.preventDefault()
  }

  const currentY = getClientY(e)
  const delta = currentY - startY // 아래로 내리면 +, 위로 올리면 -

  let next = startOffset + delta

  if (next < maxUpOffset.value) next = maxUpOffset.value
  if (next > collapsedOffset.value) next = collapsedOffset.value

  sheetTranslateY.value = next
}

const onDragEnd = () => {
  if (!isDragging.value) return
  isDragging.value = false

  // 스냅 기능: 모바일과 데스크톱 다르게 처리
  if (isMobile.value) {
    // 모바일: 60px (올림), 350px (내림)
    if (sheetTranslateY.value < (maxUpOffset.value + collapsedOffset.value) / 2) {
      sheetTranslateY.value = maxUpOffset.value
    } else {
      sheetTranslateY.value = collapsedOffset.value
    }
  } else {
    // 데스크톱: 120px (올림), 500px (내림)
    if (sheetTranslateY.value < 60) {
      sheetTranslateY.value = 0
    } else if (sheetTranslateY.value < (collapsedOffset.value / 2)) {
      sheetTranslateY.value = maxUpOffset.value
    } else {
      sheetTranslateY.value = collapsedOffset.value
    }
  }
}

// 캘린더에서 목표 운동 시간이 수정되었을 때 처리
const onGoalUpdated = (event) => {
  const goalUpdated = localStorage.getItem('goalUpdated')
  if (goalUpdated) {
    try {
      const data = JSON.parse(goalUpdated)
      // 오늘 날짜의 목표가 수정된 경우만 반영
      if (data.date === todayDateStr.value) {
        goalExerciseTime.value = data.targetMin
        console.log('HomeView - 목표 운동 시간 업데이트:', goalExerciseTime.value)
      }
    } catch (e) {
      console.warn('목표 업데이트 파싱 오류:', e)
    }
  }
}

// PC / 터치패드 휠 스크롤로도 열고 닫기
let lastWheelAt = 0

const onWheel = (e) => {
  const now = Date.now()
  // 너무 자주 토글되는 거 방지
  if (now - lastWheelAt < 250) return
  lastWheelAt = now

  if (e.deltaY < -10) {
    // 위로 스크롤 → 펼치기
    sheetTranslateY.value = 0
  } else if (e.deltaY > 10) {
    // 아래로 스크롤 → 접기
    sheetTranslateY.value = collapsedOffset
  }
}

// window 전체에서 move/up 감지
onMounted(() => {
  loadWorkoutData()
  loadWeatherData()
  loadRecommendations()
  window.addEventListener('mousemove', onDragMove)
  window.addEventListener('mouseup', onDragEnd)
  window.addEventListener('touchmove', onDragMove, { passive: false })
  window.addEventListener('touchend', onDragEnd)
  
  // 캘린더에서 목표 운동 시간 수정 시 감지
  window.addEventListener('storage', onGoalUpdated)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onDragMove)
  window.removeEventListener('mouseup', onDragEnd)
  window.removeEventListener('touchmove', onDragMove)
  window.removeEventListener('touchend', onDragEnd)
  window.removeEventListener('storage', onGoalUpdated)
})

// 운동추천 카드 가로스크롤 ---------------------------------
const scrollArea = ref(null)
const leftPadding = ref(10) // 기존 여백
const dragDirection = ref(null) // 'left' 또는 'right'

const isCardDragging = ref(false)
let cardStartX = 0
let cardScrollLeft = 0

const onCardDragStart = (e) => {
  const area = scrollArea.value
  if (!area) return

  isCardDragging.value = true
  dragDirection.value = null // 드래그 시작할 때 방향 초기화

  cardStartX = e.clientX
  cardScrollLeft = area.scrollLeft
  area.style.cursor = 'grabbing'

  e.stopPropagation()
}

const onCardDragMove = (e) => {
  const area = scrollArea.value
  if (!isCardDragging.value || !area) return

  const x = e.clientX
  const walk = (x - cardStartX) * 1.2

  // 🔍 드래그 방향 감지
  if (dragDirection.value === null) {
    dragDirection.value = walk < 0 ? 'left' : 'right'
  }

  // ▶ 오른쪽 → 왼쪽 드래그 시 패딩 제거
  if (dragDirection.value === 'left') {
    leftPadding.value = 0
  }

  // ◀ 왼쪽 → 오른쪽 드래그 시 패딩 복구
  if (dragDirection.value === 'right') {
    leftPadding.value = 10
  }

  // 실제 스크롤 이동
  area.scrollLeft = cardScrollLeft - walk

  e.preventDefault()
  e.stopPropagation()
}

const onCardDragEnd = (e) => {
  const area = scrollArea.value
  if (!area) return

  isCardDragging.value = false
  area.style.cursor = 'grab'

  dragDirection.value = null

  if (e) e.stopPropagation()
}

// 터치(모바일)용 – 스와이프도 드래그처럼 동작
const onCardTouchStart = (e) => {
  const area = scrollArea.value
  if (!area) return

  isCardDragging.value = true
  cardStartX = e.touches[0].clientX
  cardScrollLeft = area.scrollLeft
}

const onCardTouchMove = (e) => {
  const area = scrollArea.value
  if (!isCardDragging.value || !area) return

  const x = e.touches[0].clientX
  const walk = (x - cardStartX) * 1.2
  area.scrollLeft = cardScrollLeft - walk
}
</script>

<style scoped>
.exercise-card {
  position: relative;
  width: 190px;
  height: 200px;
  flex: 0 0 auto;
}

.exercise-card__bg {
  position: absolute;
  width: 190px;
  height: 200px;
  left: 0;
  top: 0;
  background: #d0ede8;
  box-shadow: 3px 4px 6.5px rgba(153, 218, 208, 0.65);
  filter: blur(2.5px);
  border-radius: 15px;
}

.exercise-card__content {
  position: relative;
  z-index: 1;
  backdrop-filter: blur(0);
}

.grabbing {
  cursor: grabbing;
}
.grabbing * {
  cursor: grabbing;
}

.top-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 14px;
  backdrop-filter: blur(4px);
  color: #ffffff;
}

.map-fab {
  position: absolute;
  right: 10px;
  bottom: 90px; /* 네비게이션 바 위 여백 */
  width: 75px;
  height: 75px;
  padding: 0;
  border: none;
  background: transparent;
  box-shadow: none;
  display: grid;
  place-items: center;
}

.summary-overlay {
  pointer-events: none; /* 아래 시트와 충돌 방지 */
}
.summary-overlay * {
  pointer-events: auto;
}
</style>
