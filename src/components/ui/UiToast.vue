<template>
  <Teleport to="body">
    <transition name="toast">
      <div v-if="isVisible" class="toast" :class="toastClassBySeverity">
        <div class="toast__content">
          <span class="toast__message">{{ props.message }}</span>
          <button class="toast__close" @click="hide">×</button>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, onUnmounted, computed } from 'vue'

interface ToastProps {
  message: string
  severity?: string
}

const props = withDefaults(defineProps<ToastProps>(), {
  severity: 'success',
})

const isVisible = ref(false)
let timeoutId: number | undefined

const toastClassBySeverity = computed<string>(() =>
  props.severity === 'success' ? 'toast--success' : 'toast--error',
)

const show = () => {
  isVisible.value = true
  timeoutId = window.setTimeout(hide, 3000)
}

const hide = () => {
  isVisible.value = false
  if (timeoutId) {
    clearTimeout(timeoutId)
    timeoutId = undefined
  }
}

defineExpose({
  show,
  hide,
})

onUnmounted(() => {
  if (timeoutId) {
    clearTimeout(timeoutId)
  }
})
</script>

<style scoped lang="scss">
.toast {
  position: fixed;
  z-index: 9999;
  max-width: 350px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  top: 30px;
  left: 50%;
  transform: translateX(-50%);

  &--success {
    background: #c2f7d5;
    border: 1px solid #bbf7d0;
    color: #16a34a;
  }

  &--error {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #dc2626;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
  }

  &__message {
    flex: 1;
    font-size: 14px;
    font-weight: 500;
  }

  &__close {
    background: none;
    border: none;
    color: inherit;
    font-size: 18px;
    cursor: pointer;
    margin-left: 12px;
    opacity: 0.7;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: transform 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;

  transform: translateY(30px);
}
.toast-enter-active,
.toast-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.toast-enter-to,
.toast-leave-from {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>
