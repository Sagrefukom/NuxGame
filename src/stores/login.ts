import { defineStore } from 'pinia'
import type { LoginState } from '@/types/login'
import { useUsersStore } from '@/stores//users'

export const useLoginStore = defineStore('login', {
  state: (): LoginState => ({
    currentUser: null,
    isLoading: false,
    loginError: 'User not found or data is incorrect',
  }),
  actions: {
    async login(username: string, phone: string) {
      const usersStore = useUsersStore()
      const foundUser = usersStore.users?.find(
        (user) =>
          user.username.toLocaleLowerCase().trim() === username.toLocaleLowerCase().trim() &&
          user.phone === phone,
      )
      if (foundUser) {
        this.currentUser = foundUser
      } else {
        throw new Error()
      }
    },
  },
})
