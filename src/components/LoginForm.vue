<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUsersStore } from '@/stores/users'
import { useLoginStore } from '@/stores/login'
import { useValidation } from '@/composables/useValidation'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiToast from '@/components/ui/UiToast.vue'

const router = useRouter()

const userStore = useUsersStore()
const loginStore = useLoginStore()

const { validateUsername, validatePhone } = useValidation()

const toastRef = ref<InstanceType<typeof UiToast> | null>(null)

const form = reactive({
  username: '',
  phone: '',
})

const errors = reactive({
  username: '',
  phone: '',
})

const isFormValid = computed(() => {
  return form.username.length > 0 && form.phone.length > 0 && !errors.username && !errors.phone
})

async function validateForm() {
  errors.username = ''
  errors.phone = ''

  if (form.username && !validateUsername(form.username)) {
    errors.username = 'Username must contain only letters'
  }

  if (form.phone && !validatePhone(form.phone)) {
    errors.phone = 'Phone number contains invalid characters'
  }
}

async function handleSubmit() {
  loginStore.isLoading = true
  validateForm()

  if (!isFormValid.value) {
    return
  }

  try {
    await userStore.getUsers()
    await loginStore.login(form.username, form.phone)
    router.push({ name: 'users' })
  } catch {
    if (toastRef.value) {
      toastRef.value?.show()
    }
    form.username = ''
    form.phone = ''
  } finally {
    setTimeout(() => {
      loginStore.isLoading = false
    }, 500)
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="form">
    <div class="form__group">
      <label for="username" class="form__label">Username</label>
      <UiInput
        id="username"
        name="username"
        v-model="form.username"
        placeholder="Enter username (letters only)"
        class="form__input"
        @update:modelValue="validateForm"
      />
      <span v-if="errors.username" class="form__error">
        {{ errors.username }}
      </span>
    </div>

    <div class="form__group">
      <label for="phone" class="form__label">Phone number</label>
      <UiInput
        id="phone"
        name="phone"
        v-model="form.phone"
        placeholder="Enter phone number"
        class="form__input"
        @update:modelValue="validateForm"
      />
      <span v-if="errors.phone" class="form__error">
        {{ errors.phone }}
      </span>
    </div>

    <UiButton
      :disabled="!isFormValid || loginStore.isLoading"
      :is-loading="loginStore.isLoading"
      label="log in"
    />
    <UiToast ref="toastRef" :message="loginStore.loginError" severity="error" />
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
