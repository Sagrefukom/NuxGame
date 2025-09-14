import { defineStore } from 'pinia'
import type { FavoritesState } from '@/types/favorites'

export const useFavoritesStore = defineStore('favorites', {
  state: (): FavoritesState => ({
    favorites: [],
  }),
  actions: {
    addToFavorites(todoId: number) {
      const index = this.favorites.indexOf(todoId)
      if (index === -1) {
        this.favorites.push(todoId)
        this.setFavorites()
      }
      return
    },
    setFavorites(): void {
      localStorage.setItem('favouriteIds', JSON.stringify(this.favorites))
    },
    getFavorites(): number[] {
      const favorites = localStorage.getItem('favouriteIds')
      if (!favorites) return []

      const parsed = JSON.parse(favorites)
      return Array.isArray(parsed) ? parsed : []
    },
    initFavorites(): void {
      const storedFavorites = this.getFavorites()
      this.favorites = storedFavorites
    },
  },
})
