<script setup lang="ts">
import { useFavoritesStore } from '@/stores/favorites'
import type { ExtendedTodo } from '@/types/todos'

interface TodoItemProps {
  todo: ExtendedTodo
}

const favoritesStore = useFavoritesStore()

const props = defineProps<TodoItemProps>()

function addToFavorites(todo: ExtendedTodo) {
  favoritesStore.addToFavorites(todo.id)
}
</script>

<template>
  <div class="todo" :class="{ 'todo--completed': props.todo.completed }">
    <div class="todo__content">
      <div class="todo__header">
        <h3 class="todo__title">{{ props.todo.title }}</h3>
        <span
          class="todo__status"
          :class="{
            'todo__status--completed': props.todo.completed,
            'todo__status--pending': !props.todo.completed,
          }"
        >
          {{ props.todo.completed ? 'Completed' : 'In Progress' }}
        </span>
      </div>
      <div class="todo__footer">
        <div class="todo__meta">
          <span class="todo__user-id">User ID: {{ props.todo.userId }}</span>
          <span class="todo__task-id">Task ID:{{ props.todo.id }}</span>
        </div>
        <div
          v-if="!props.todo.favorites"
          @click="addToFavorites(props.todo)"
          class="todo__favorites"
        >
          Add to <span class="todo__star">⭐</span>
        </div>
        <span v-else class="todo__favorite">favorite</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.todo {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  padding: 20px;
  border: 2px solid #e3f2fd;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(33, 150, 243, 0.2);
    border-color: #64b5f6;
  }

  &--completed {
    opacity: 0.8;
    background: rgba(200, 230, 201, 0.7);
    border-color: #a5d6a7;
  }

  @media (max-width: 480px) {
    padding: 16px;
  }
  &__content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }

  &__title {
    color: #1976d2;
    font-size: 18px;
    font-weight: 600;
    margin: 0;
    line-height: 1.4;
    flex: 1;
    width: 500px;
    @media (max-width: 1200px) {
      width: 400px;
    }

    @media (max-width: 992px) {
      width: 700px;
    }

    @media (max-width: 768px) {
      width: 100%;
    }

    @media (max-width: 480px) {
      font-size: 16px;
    }
  }

  &__status {
    font-size: 14px;
    font-weight: 500;
    padding: 4px 12px;
    border-radius: 20px;
    white-space: nowrap;

    &--completed {
      background: #48f14d;
      color: #2e7d32;
    }

    &--pending {
      background: #ffecb3;
      color: #f57c00;
    }

    @media (max-width: 768px) {
      align-self: flex-start;
    }
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__meta {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 16px;
    padding-top: 12px;
    border-top: 1px solid #e3f2fd;
  }

  &__user-id,
  &__task-id {
    color: #616161;
    font-size: 14px;
    font-weight: 500;
  }

  &__favorites {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 20px;
    white-space: nowrap;
    background: #0ea5e9;
    color: #ffffff;
    cursor: pointer;
  }

  &__star {
    font-size: 14px;
    margin-left: 5px;
    margin-bottom: 2px;
  }

  &__favorite {
    font-size: 14px;
    font-weight: 500;
    text-transform: capitalize;
    padding: 4px 12px;
    border-radius: 20px;
    white-space: nowrap;
    background: #f148e3;
    color: #ffffff;
  }
}
</style>
