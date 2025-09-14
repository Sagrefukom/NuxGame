import type { User } from '@/types/users'

export interface LoginState {
  currentUser: null | User
  isLoading: boolean
  loginError: string
}
