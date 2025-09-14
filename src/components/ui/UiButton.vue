<script setup lang="ts">
interface ButtonProps {
  disabled?: boolean
  isLoading?: boolean
  label: string
}

const props = withDefaults(defineProps<ButtonProps>(), {
  disabled: false,
  isLoading: false,
})

const emit = defineEmits(['click'])

const handleClick = () => {
  if (!props.isLoading && !props.disabled) {
    emit('click')
  }
}
</script>

<template>
  <button class="btn" type="submit" :disabled="disabled || isLoading" @click="handleClick">
    <span v-if="isLoading" class="btn__loader"></span>
    <span v-else class="btn__label">{{ props.label }}</span>
  </button>
</template>

<style lang="scss" scoped>
.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 48px;
  padding: 12px 24px;
  line-height: 21px;
  font-weight: 800;
  border-radius: 12px;
  box-shadow: 0px 10px 50px 0px #00000026;
  border: 1px solid #52b8e7;
  text-transform: uppercase;
  background: #0ea5e9;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease-in-out;

  &:active,
  &:hover,
  :focus {
    background: #0369a1;
  }

  &:disabled {
    cursor: not-allowed;
    background: #6c757d;
    border: 1.5px solid rgba(255, 255, 255, 0.2);
    color: #dbe2e8;
    opacity: 0.7;
  }

  &__label {
    text-transform: uppercase;
  }

  &__loader {
    display: inline-block;
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
  &--icon {
    height: 35px;
    padding: 5px 15px;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
