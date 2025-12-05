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
  flex-direction: row;
  gap: 10px;
  padding: 6px 0 6px 4px;
  overflow-x: auto;
  scrollbar-width: thin;
}

.quick-btn {
  flex: 0 0 auto;
  text-align: left;
  padding: 10px 16px;
  border-radius: 12px;
  border: none;
  background: #89d5c9;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(137, 213, 201, 0.3);
  transition: transform 0.08s ease;
}

.quick-btn:hover {
  transform: translateY(-2px);
}
</style>
