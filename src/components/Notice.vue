<template>
  <transition name="fade">
    <div v-if="message" class="notice" :class="importanceClass">
      {{ message }}
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  importance: {
    type: Number,
    default: 0
  },
  timestamp: {
    type: Number,
    default: 0
  }
})

const importanceClass = computed(() => {
  if (props.importance >= 2) return 'notice-danger'
  if (props.importance === 1) return 'notice-warning'
  return 'notice-info'
})
</script>

<style scoped>
.notice {
  position: fixed;
  top: 4rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  font-family: 'Spoqa Han Sans Neo', 'Noto Sans KR', sans-serif;
}

.notice-info {
  background-color: rgba(146, 137, 112, 0.15);
  color: var(--cnsalit-black);
}

.notice-warning {
  background-color: rgba(224, 222, 76, 0.2);
  color: var(--cnsalit-black);
}

.notice-danger {
  background-color: rgba(255, 86, 78, 0.2);
  color: var(--cnsalit-red);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
