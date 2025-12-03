<template>
  <div class="page">
    <div class="page-header">
      <h2>📝 기록</h2>
    </div>
    <div class="page-content">
      <p>운동 기록 페이지 (준비 중)</p>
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
}
</style>
