<script setup lang="ts">
interface InputProps {
  id: string
  name: string
  modelValue: string
  placeholder: string
}
const props = defineProps<InputProps>()

const emit = defineEmits(['update:modelValue'])

function onInputChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="input">
    <input
      :id="props.id"
      type="text"
      class="input__item"
      :name="props.name"
      :placeholder="props.placeholder"
      :value="props.modelValue"
      @input="onInputChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.input {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  &__item {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 800;
    padding: 5px 15px;
    border: 2px solid #cbb4b4;
    border-radius: 10px;
    background: #ffffff;
    color: #242424;
    &::placeholder {
      font-weight: bold;
      opacity: 0.5;
      color: #cbb4b4;
    }
  }
}
</style>
