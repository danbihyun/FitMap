<template>
  <div class="quick-buttons">
    <button
      v-for="btn in buttons"
      :key="btn.label + (btn.id || '') + (btn.type || '')"
      class="quick-btn"
      @click="$emit('select', btn)"
    >
      {{ btn.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  buttons: {
    type: Array,
    default: () => []
  }
});
defineEmits(["select"]);
</script>

<style scoped>
.quick-buttons {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 8px;
  padding: 8px 0;
}

.quick-btn {
  flex: 0 0 auto;
  padding: 8px 12px;
  border-radius: 999px;
  border: none;
  background: #8edacd;
  color: #000;
  font-size: 14px;
  cursor: pointer;
}
</style>
