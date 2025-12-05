<template>
  <div class="modal-overlay" @click.self="emitClose">
    <div class="modal-box">
      <div class="modal-content">
        {{ message }}
      </div>

      <div class="modal-buttons">
        <button class="modal-btn cancel" @click="emitClose">닫기</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  message: String
});

const emit = defineEmits(["close"]);
const emitClose = () => emit("close");
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(2px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-box {
  width: 300px;
  background: white;
  border-radius: 24px;
  padding: 24px 20px;
  text-align: center;
}

.modal-content {
  font-size: 18px;
  margin-bottom: 20px;
}

.modal-buttons {
  display: flex;
  justify-content: center;
}

.modal-btn {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 12px;
  background: #e5e5e5;
  color: #333;
  cursor: pointer;
}
</style>
