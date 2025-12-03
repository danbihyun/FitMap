<template>
  <div class="dashboard-page">
    <div class="dashboard-content">
      <div class="welcome-section">
        <h1>🏠 홈</h1>
        <p>로그인 성공! 대시보드에 오신 것을 환영합니다.</p>
        <div class="info-grid">
          <div class="info-card">
            <div class="icon">📍</div>
            <div class="title">시설 조회</div>
            <p>지도에서 주변 운동시설을 찾아보세요</p>
          </div>
          <div class="info-card">
            <div class="icon">📝</div>
            <div class="title">운동 기록</div>
            <p>운동 내역을 기록하고 통계를 보세요</p>
          </div>
          <div class="info-card">
            <div class="icon">💬</div>
            <div class="title">AI 챗봇</div>
            <p>운동 관련 조언을 받아보세요</p>
          </div>
          <div class="info-card">
            <div class="icon">👤</div>
            <div class="title">프로필</div>
            <p>개인 정보를 관리하세요</p>
          </div>
        </div>
      </div>
    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import BottomNav from '@/components/BottomNav.vue'
</script>

<style scoped>
.dashboard-page {
  position: relative;
  height: 100vh;
  background: white;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dashboard-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 78px;
}

.welcome-section {
  padding: 24px 16px;
}

.welcome-section h1 {
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 12px 0;
  color: #1a1a1a;
}

.welcome-section > p {
  font-size: 14px;
  color: #6b7a89;
  margin: 0 0 24px 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.info-card {
  padding: 16px;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #f0f0f0;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.info-card:active {
  background: #f0f0f0;
  transform: translateY(-2px);
}

.icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.title {
  font-size: 13px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 4px;
}

.info-card p {
  font-size: 11px;
  color: #6b7a89;
  margin: 0;
  line-height: 1.3;
}
</style>


