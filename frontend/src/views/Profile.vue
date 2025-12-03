<template>
  <div class="page">
    <div class="page-header">
      <h2>👤 프로필</h2>
    </div>
    <div class="page-content">
      <p>프로필 페이지 (준비 중)</p>
      <div class="profile-section">
        <div class="profile-item">
          <span class="label">이메일</span>
          <span class="value">user@example.com</span>
        </div>
        <div class="profile-item">
          <span class="label">닉네임</span>
          <span class="value">운동 열심인</span>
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
.page {
  position: relative;
  height: 100vh;
  background: white;
  display: flex;
  flex-direction: column;
}

.page-header {
  padding: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.page-header h2 {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  color: #1a1a1a;
}

.page-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  margin-bottom: 78px;
}

.page-content p {
  color: #6b7a89;
  font-size: 14px;
  margin: 0 0 24px 0;
}

.profile-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.profile-item {
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  font-size: 12px;
  color: #6b7a89;
  font-weight: 600;
}

.value {
  font-size: 13px;
  color: #1a1a1a;
}
</style>
