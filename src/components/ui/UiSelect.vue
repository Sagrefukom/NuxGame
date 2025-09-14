<script setup lang="ts">
export interface Option<T extends string | number> {
  label: string
  value: T
}

export interface SelectProps<T extends string | number> {
  modelValue: T
  options: Option<T>[]
  name?: string
  disabled?: boolean
}

const props = defineProps<SelectProps<string | number>>()

const emit = defineEmits<{
  <T extends string | number>(e: 'update:modelValue', value: T): void
}>()

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  const value = target.value as typeof props.modelValue
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="select">
    <select
      :name="props.name"
      :disabled="props.disabled"
      class="select__item"
      :value="props.modelValue"
      @change="onChange"
    >
      <option
        v-for="opt in props.options"
        :key="opt.value"
        :value="opt.value"
        class="select__option"
      >
        {{ opt.label }}
      </option>
    </select>
  </div>
</template>

<style scoped lang="scss">
.select {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  &__item {
    background: rgba(255, 255, 255, 0.9);
    border: 2px solid #90caf9;
    border-radius: 8px;
    padding: 10px 16px;
    color: #1976d2;
    font-size: 14px;
    font-weight: 500;
    width: 150px;
    height: 48px;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
    box-shadow: 0 2px 8px rgba(33, 150, 243, 0.1);

    &:hover {
      border-color: #64b5f6;
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.2);
    }

    &:focus {
      border-color: #1976d2;
      box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
    }

    &:disabled {
      background: #e3f2fd;
      border-color: #bbdefb;
      color: #90caf9;
      cursor: not-allowed;
    }

    @media (max-width: 1200px) {
      width: 125px;
    }
    @media (max-width: 992px) {
      width: 150px;
    }

    @media (max-width: 480px) {
      width: 120px;
    }
  }

  &__option {
    background: white;
    color: #1976d2;
    padding: 8px;
  }
}
</style>
