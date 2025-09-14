import { type MaybeRefOrGetter, toValue } from 'vue'

export function useValidation() {
  const validateUsername = (username: MaybeRefOrGetter<string>): boolean => {
    const value = toValue(username)
    return /^[a-zA-Z]+$/.test(value)
  }

  const validatePhone = (phone: MaybeRefOrGetter<string>): boolean => {
    const value = toValue(phone)
    return /^[\d\-\+\(\)\.]+$/.test(value)
  }

  const validateUserId = (userId: MaybeRefOrGetter<string>): boolean => {
    const value = toValue(userId)
    return /^\d+$/.test(value)
  }

  return {
    validateUsername,
    validatePhone,
    validateUserId,
  }
}
