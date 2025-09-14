<script setup lang="ts">
import { onMounted } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import UserInfo from '@/components/user/UserInfo.vue'
import TodoList from '@/components/todo/TodoList.vue'
import CreateTodoForm from '@/components/todo/CreateTodoForm.vue'

const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.initFavorites()
})
</script>

<template>
  <div class="container">
    <UserInfo />
    <div class="content-wrapper">
      <TodoList />
      <CreateTodoForm />
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 1200px;
  width: 100%;
  padding: 20px;
}
.content-wrapper {
  display: flex;
  justify-content: space-between;
  width: 100%;

  @media (max-width: 992px) {
    flex-direction: column;
  }
}
</style>
