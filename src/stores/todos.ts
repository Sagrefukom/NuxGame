import { defineStore } from 'pinia'
import type { TodosState, Todo, ExtendedTodo } from '@/types/todos'
import { useFavoritesStore } from '@/stores//favorites'

export const useTodosStore = defineStore('todos', {
  state: (): TodosState => ({
    todos: [],
    isLoading: false,
  }),
  actions: {
    async getTodos(): Promise<Todo[]> {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos')
      if (!response.ok) {
        throw new Error('Failed to fetch todos')
      }
      const todos = await response.json()
      this.todos = todos
      return todos
    },
  },
  getters: {
    uniqueUsersIds(): number[] {
      return Array.from(new Set(this.todos && this.todos.map((t) => t.userId)))
    },
    extendedTodos(): ExtendedTodo[] {
      const favoritesStore = useFavoritesStore()
      return this.todos.map(
        (todo: Todo): ExtendedTodo => ({
          ...todo,
          favorites: favoritesStore.favorites.includes(todo.id),
        }),
      )
    },
    nextTodoId(): number {
      if (this.todos.length === 0) return 1
      return this.todos.reduce((max, todo) => Math.max(max, todo.id), 0) + 1
    },
  },
})
