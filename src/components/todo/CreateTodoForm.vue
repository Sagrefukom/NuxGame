<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useTodosStore } from '@/stores/todos'
import { useValidation } from '@/composables/useValidation'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiToast from '@/components/ui/UiToast.vue'

const todoStore = useTodosStore()

const { validateUserId } = useValidation()

const toastRef = ref<InstanceType<typeof UiToast> | null>(null)

const form = reactive({
  title: '',
  userId: '',
})

const errors = reactive({
  userId: '',
})

const isFormValid = computed(() => {
  return form.title.length > 0 && form.userId.length > 0 && !errors.userId
})

async function validateForm() {
  errors.userId = ''

  if (form.userId && !validateUserId(form.userId)) {
    errors.userId = 'userId must contain only numbers'
  }
}

async function createTodo() {
  if (!isFormValid.value) {
    return
  }

  todoStore.isLoading = true
  validateForm()

  try {
    const payload = {
      id: todoStore.nextTodoId,
      title: form.title,
      userId: +form.userId,
      completed: false,
      favorites: false,
    }
    todoStore.todos.push(payload)
    toastRef.value?.show()
  } finally {
    form.title = ''
    form.userId = ''
    setTimeout(() => {
      todoStore.isLoading = false
    }, 500)
  }
}
</script>

<template>
  <form @submit.prevent="createTodo" class="form">
    <div class="form__header">
      <h2 class="form__title">Create todo</h2>
    </div>
    <div class="form__group">
      <label for="username" class="form__label">Title</label>
      <UiInput
        id="title"
        name="title"
        v-model="form.title"
        placeholder="Enter title"
        class="form__input"
        @update:modelValue="validateForm"
      />
    </div>

    <div class="form__group">
      <label for="phone" class="form__label">UserId</label>
      <UiInput
        id="phone"
        name="phone"
        v-model="form.userId"
        placeholder="Enter UserId"
        class="form__input"
        @update:modelValue="validateForm"
      />
      <span v-if="errors.userId" class="form__error">
        {{ errors.userId }}
      </span>
    </div>

    <UiButton
      @click="createTodo"
      :disabled="!isFormValid || todoStore.isLoading"
      :is-loading="todoStore.isLoading"
      label="Create"
    />
    <UiToast ref="toastRef" message="Todo successfully added!" />
  </form>
</template>

<style scoped lang="scss">
.form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 40px;
  border: 2px solid #9db3ff;
  border-radius: 12px;
  width: 100%;
  max-width: 350px;
  height: fit-content;
  margin: 20px 20px 0 0;

  @media (max-width: 992px) {
    max-width: 500px;
    margin: auto;
  }

  &__header {
    text-align: center;
    margin-bottom: 15px;
    padding-bottom: 20px;
    border-bottom: 2px solid #90caf9;
  }

  &__title {
    color: #1565c0;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;
    position: relative;
  }

  &__label {
    padding-left: 5px;
  }

  &__input {
    margin-bottom: 25px;
  }

  &__error {
    position: absolute;
    bottom: 0;
    padding-left: 5px;
    font-size: 14px;
    color: #f50707;
  }
}
</style>
