<template>
  <div class="dashboard-main">
    <!-- 상단 헤더 -->
    <div class="header">
      <div class="logo">FITMAP</div>
      <div class="date-display">2025년 12월</div>
    </div>

    <!-- 메인 스크롤 컨텐츠 -->
    <div class="main-scroll-content">
      <!-- 캘린더 주간 뷰 -->
      <div class="calendar-section">
        <div class="week-days">
          <div class="day-item">
            <span class="day-label">월</span>
            <span class="day-number">1</span>
            <div class="day-indicator"></div>
          </div>
          <div class="day-item">
            <span class="day-label">화</span>
            <span class="day-number">2</span>
            <div class="day-indicator"></div>
          </div>
          <div class="day-item">
            <span class="day-label">수</span>
            <span class="day-number">3</span>
            <div class="day-indicator"></div>
          </div>
          <div class="day-item active">
            <span class="day-label">목</span>
            <span class="day-number">4</span>
          </div>
          <div class="day-item">
            <span class="day-label">금</span>
            <span class="day-number">5</span>
            <div class="day-indicator"></div>
          </div>
          <div class="day-item">
            <span class="day-label">토</span>
            <span class="day-number">6</span>
            <div class="day-indicator"></div>
          </div>
          <div class="day-item">
            <span class="day-label">일</span>
            <span class="day-number">7</span>
            <div class="day-indicator"></div>
          </div>
        </div>
        <div class="swipe-hint">아래로 내려 오늘의 운동 일정을 확인하세요!</div>
      </div>

      <!-- 운동 통계 섹션 -->
      <div class="stats-overlay">
        <div class="date-header">2025년 12월 4일</div>
        
        <div class="stat-card goal">
          <div class="stat-icon">⏱️</div>
          <div class="stat-label">목표 운동 시간</div>
          <div class="stat-value large">60<span class="unit">분</span></div>
        </div>

        <div class="stat-card">
          <div class="stat-icon small">🏃</div>
          <div class="stat-label small">총 운동 시간</div>
          <div class="stat-value medium">60<span class="unit">분</span></div>
        </div>

        <div class="stat-card">
          <div class="stat-icon small">🔥</div>
          <div class="stat-label small">총 칼로리</div>
          <div class="stat-value medium">1,234<span class="unit">kcal</span></div>
        </div>
      </div>

      <!-- 슬라이드업 컨텐츠 (스크롤 시 나타남) -->
      <div class="slide-content">
        <div class="drag-handle"></div>

        <!-- 날씨 및 위치 정보 -->
        <div class="weather-section">
          <div class="weather-icon">☀️</div>
          <div class="temperature">-2°</div>
          <div class="weather-info">
            <div class="info-item">
              <span class="icon">📍</span>
              <span class="text">대구광역시</span>
            </div>
            <div class="info-item">
              <span class="icon">💧</span>
              <span class="text">강수량 23%</span>
            </div>
            <div class="info-item">
              <span class="icon">🌬️</span>
              <span class="text">공기질 매우좋음</span>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <!-- 오늘의 추천 운동 -->
        <div class="recommendation-section">
        <h2 class="section-title">오늘의 추천 운동</h2>
        
        <div class="cards-container">
          <div class="cards-wrapper">
            <!-- 카드 1: 선호도 기반 -->
            <div class="exercise-card">
              <div class="card-header">평소에 자주 하는 운동이에요</div>
              <div class="card-divider"></div>
              <div class="exercise-list">
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
              </div>
            </div>

            <!-- 카드 2: 난이도 기반 -->
            <div class="exercise-card">
              <div class="card-header">이 정도 난이도는 어때요?</div>
              <div class="card-divider"></div>
              <div class="exercise-list">
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
              </div>
            </div>

            <!-- 카드 3: 밸런스 -->
            <div class="exercise-card highlighted">
              <div class="card-header highlight">전신을 고르게 쓰는 운동이에요</div>
              <div class="card-divider"></div>
              <div class="exercise-list">
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
              </div>
            </div>

            <!-- 카드 4: 하이브리드 -->
            <div class="exercise-card highlighted">
              <div class="card-header highlight">시간이 없을 때 추천해요</div>
              <div class="card-divider"></div>
              <div class="exercise-list">
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
              </div>
            </div>

            <!-- 카드 5: 랜덤 -->
            <div class="exercise-card">
              <div class="card-header">오늘의 랜덤 운동은?</div>
              <div class="card-divider"></div>
              <div class="exercise-list">
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
                <div class="exercise-item"># 추천 운동종목 1</div>
              </div>
            </div>
          </div>
        </div>

        <div class="tip-text">
          Tip. 운동 기록이 많아질수록 더 정확한 추천을 받아볼 수 있어요!
        </div>
      </div>
    </div>
  </div>

  <!-- 지도 버튼 -->
    <button class="map-button" @click="goToMap">
      <span class="map-icon">📍</span>
    </button>

    <!-- 하단 네비게이션 -->
    <BottomNav />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()

// 상태 관리
const currentDate = ref('2025년 12월 4일')

// 지도 페이지로 이동
const goToMap = () => {
  router.push('/map')
}
</script>

<style scoped>
.dashboard-main {
  position: relative;
  width: 100%;
  max-width: 393px;
  height: 100vh;
  margin: 0 auto;
  background: #89D5C9;
  overflow: hidden;
  font-family: 'Inter', 'Pretendard', sans-serif;
}

/* 메인 스크롤 영역 */
.main-scroll-content {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 100px;
}

/* 상단 헤더 */
.header {
  position: sticky;
  top: 0;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 10;
  background: #89D5C9;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: #FFFFFF;
  letter-spacing: 0.05em;
}

.date-display {
  font-weight: 600;
  font-size: 20px;
  color: #FFFFFF;
}

/* 캘린더 섹션 */
.calendar-section {
  padding: 20px 25px 40px;
  color: #FFFFFF;
  background: #89D5C9;
}

.week-days {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.day-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
}

.day-label {
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 2.8em;
  margin-left: 2.8em;
}

.day-number {
  font-size: 18px;
  font-weight: 400;
}

.day-item.active {
  position: relative;
}

.day-item.active .day-number {
  background: #FFFFFF;
  color: #89D5C9;
  width: 35px;
  height: 35px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-indicator {
  width: 5px;
  height: 5px;
  background: #C4C4C4;
  border-radius: 50%;
  margin-top: 5px;
}

.day-item:nth-child(4) .day-indicator {
  background: #FFFFFF;
}

.swipe-hint {
  text-align: center;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.05em;
  margin-top: 10px;
  opacity: 0.9;
}

/* 운동 통계 오버레이 (상단 고정) */
.stats-overlay {
  padding: 30px 25px;
  background: rgba(137, 213, 201, 0.95);
  backdrop-filter: blur(10px);
}

.date-header {
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: #FFFFFF;
  margin-bottom: 25px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  position: relative;
}

.stat-card.goal {
  margin-bottom: 30px;
}

.stat-icon {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  flex-shrink: 0;
}

.stat-icon.small {
  width: 35px;
  height: 35px;
  border-radius: 12px;
  font-size: 25px;
}

.stat-label {
  font-size: 18px;
  font-weight: 600;
  color: #FFFFFF;
  flex: 1;
}

.stat-label.small {
  font-size: 16px;
  font-weight: 500;
}

.stat-value {
  font-weight: 700;
  color: #FFFFFF;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.15);
}

.stat-value.large {
  font-size: 60px;
  line-height: 1;
  letter-spacing: -0.02em;
}

.stat-value.medium {
  font-size: 48px;
  line-height: 1;
  letter-spacing: -0.02em;
}

.unit {
  font-size: 0.4em;
  margin-left: 4px;
  font-weight: 500;
}

/* 슬라이드업 컨텐츠 */
.slide-content {
  background: linear-gradient(180deg, #F4FFFD 0%, #CCFFF7 100%);
  box-shadow: 0px -1px 9px rgba(0, 0, 0, 0.25);
  border-radius: 20px 20px 0px 0px;
  padding: 15px 25px 40px;
  min-height: 100vh;
}

.drag-handle {
  width: 101px;
  height: 5px;
  background: #D0EDE8;
  border-radius: 5px;
  margin: 0 auto 20px;
}

/* 날씨 섹션 */
.weather-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 20px;
  background: #FFFFFF;
  border-radius: 20px;
  padding: 25px 20px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.08);
}

.weather-icon {
  font-size: 80px;
  filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.15));
}

.temperature {
  font-size: 60px;
  font-weight: 500;
  color: #212121;
  letter-spacing: -0.07em;
  line-height: 1;
}

.weather-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: #666;
}

.icon {
  font-size: 14px;
}

.divider {
  width: 100%;
  height: 1px;
  background: #E5E5E5;
  margin: 25px 0;
}

/* 운동 통계 */
.stats-section {
  margin-bottom: 20px;
}

.date-header {
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: #FFFFFF;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.25);
  margin-bottom: 20px;
  background: rgba(137, 213, 201, 0.3);
  padding: 10px;
  border-radius: 10px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  position: relative;
}

.stat-card.goal {
  margin-bottom: 30px;
}

.stat-icon {
  width: 40px;
  height: 40px;
  background: #89D5C9;
  box-shadow: 3px 3px 7.6px #61C2B2;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  flex-shrink: 0;
}

.stat-icon.small {
  width: 35px;
  height: 35px;
  border-radius: 12px;
  font-size: 25px;
}

.stat-label {
  font-size: 20px;
  font-weight: 600;
  color: #FFFFFF;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
  flex: 1;
}

.stat-label.small {
  font-size: 18px;
  font-weight: 500;
  color: #FFFFFF;
}

.stat-value {
  font-weight: 700;
  color: #FFFFFF;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.stat-value.large {
  font-size: 50px;
  line-height: 1;
}

.stat-value.medium {
  font-size: 40px;
  line-height: 1;
}

.unit {
  font-size: 0.5em;
  margin-left: 2px;
}

/* 추천 운동 섹션 */
.recommendation-section {
  margin-top: 30px;
}

.section-title {
  font-size: 20px;
  font-weight: 500;
  color: #000000;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.25);
  margin-bottom: 20px;
}

.cards-container {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  margin-bottom: 15px;
}

.cards-container::-webkit-scrollbar {
  display: none;
}

.cards-wrapper {
  display: flex;
  gap: 15px;
  padding: 5px 0;
}

.exercise-card {
  min-width: 190px;
  height: 200px;
  background: #D0EDE8;
  box-shadow: 3px 4px 6.5px rgba(153, 218, 208, 0.65);
  border-radius: 15px;
  padding: 20px 15px;
  flex-shrink: 0;
  position: relative;
}

.exercise-card.highlighted {
  background: linear-gradient(135deg, #D0EDE8 0%, #B4E0D9 100%);
}

.card-header {
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  color: #000000;
  margin-bottom: 15px;
}

.card-header.highlight {
  font-weight: 700;
  color: #005346;
}

.card-divider {
  width: 100%;
  height: 1px;
  background: #B4E0D9;
  margin-bottom: 15px;
}

.exercise-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.exercise-item {
  font-size: 12px;
  font-weight: 500;
  color: #000000;
  display: flex;
  align-items: center;
}

.tip-text {
  font-size: 10px;
  font-weight: 400;
  color: #212121;
  text-align: center;
  margin-top: 15px;
}

/* 지도 버튼 */
.map-button {
  position: fixed;
  bottom: 100px;
  right: 17px;
  width: 65px;
  height: 65px;
  background: #89D5C9;
  box-shadow: 2px 4px 5px rgba(0, 0, 0, 0.25);
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: transform 0.2s;
}

.map-button:active {
  transform: scale(0.95);
}

.map-icon {
  font-size: 30px;
}

/* 하단 네비게이션은 BottomNav 컴포넌트에서 처리 */

/* 반응형 */
@media (max-width: 393px) {
  .dashboard-main {
    max-width: 100%;
  }
  
  .bottom-nav {
    max-width: 100%;
  }
}

/* 스크롤 애니메이션 */
@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.slide-content {
  animation: slideUp 0.3s ease-out;
}
</style>
