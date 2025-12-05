<template>
  <div class="modal-overlay" @click.self="emitClose">
    <div class="modal-box" @click.stop>
      <div class="modal-content">
        <slot name="content"></slot>
      </div>

      <div class="modal-buttons">
        <button class="modal-btn apply" @click="emitApply">
          로그인
        </button>
      </div>
    </div>
  </div>
</template>


<script setup>
const emit = defineEmits(["apply", "close"]);

const emitClose = () => emit("close");
const emitApply = () => emit("apply");
</script>

<style scoped>
/* 배경 (어둡고 blur) */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeIn 0.25s ease-out;
  z-index: 9999 !important;
}

/* 모달 박스 */
.modal-box {
  width: 300px;
  background: #ffffff;
  border-radius: 24px;
  padding: 24px 20px;
  text-align: center;
  animation: popIn 0.2s ease-out;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  position: relative;
  z-index: 10000 !important;
}

/* 내용 영역 */
.modal-content {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
}

/* 버튼 영역 — 중앙 정렬 */
.modal-buttons {
  display: flex;
  justify-content: center;
}

/* 공통 버튼 */
.modal-btn {
  width: 80%;
  height: 46px;
  border-radius: 12px;
  font-size: 16px;
  border: none;
  cursor: pointer;
}

/* 로그인 버튼 (민트색) */
.apply {
  background: #89d5c9;
  color: white;
}

/* 애니메이션 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes popIn {
  from {
    transform: scale(0.85);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
