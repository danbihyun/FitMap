<template>
  <nav class="bottom-nav">
    <button class="nav-item" @click="goTo('/chatbot')">
      <span>🏠</span>
    </button>
    <button class="nav-item" @click="goTo('/exercise')">
      <span>📅</span>
    </button>
    <button class="nav-item" @click="goTo('/records')">
      <span>📄</span>
    </button>
    <button class="nav-item" @click="goTo('/stats')">
      <span>📊</span>
    </button>
    <button class="nav-item" @click="goTo('/profile')">
      <span>👤</span>
    </button>
  </nav>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const goTo = (path) => {
  router.push(path);
};
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 430px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
  background: #ff4b4b;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.1);
}

.nav-item {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 22px;
}
</style>
