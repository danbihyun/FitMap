<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="app-root">
    <div class="app-shell">
      <RouterView />
    </div>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100vw;
  height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  overflow: hidden;
}

#app {
  width: 100vw;
  height: 100vh;
}

.app-root {
  min-height: 100vh;
  background: #f5f7f6;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
}

.app-shell {
  position: relative;
  width: 393px;
  height: 844px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

@media (max-width: 430px) {
  .app-shell {
    width: 100vw;
    height: 100vh;
    border-radius: 0;
    box-shadow: none;
  }
  
  .app-root {
    padding: 0;
  }
}
</style>