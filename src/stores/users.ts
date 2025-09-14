import { defineStore } from 'pinia'
import type { UsersState, User } from '@/types/users'

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    users: [],
  }),
  actions: {
    async getUsers(): Promise<User[]> {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      const users = await response.json()
      this.users = users
      return users
    },
  },
})
