<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useTodosStore } from '@/stores/todos'
import type { ExtendedTodo } from '@/types/todos'
import UiInput from '@/components/ui/UiInput.vue'
import UiSelect, { type Option } from '@/components/ui/UiSelect.vue'
import TodoItem from '@/components/todo/TodoItem.vue'

const todosStore = useTodosStore()

onMounted(async () => {
  try {
    await todosStore.getTodos()
  } catch (error) {
    console.log(error)
  }
})

const searchQuery = ref('')

const statusFilter = ref<'all' | 'completed' | 'in_progress' | 'favorites'>('all')
const statusOptions: Option<typeof statusFilter.value>[] = [
  { label: 'All', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'In progress', value: 'in_progress' },
  { label: 'Favorites', value: 'favorites' },
]

const userFilter = ref<number | 'all'>('all')

const userOptions = computed<Option<typeof userFilter.value>[]>(() => [
  { label: 'All', value: 'all' },
  ...todosStore.uniqueUsersIds.map((id) => ({
    label: `UserId: ${id}`,
    value: id,
  })),
])

const filteredTodos = computed(() =>
  todosStore.extendedTodos.filter(
    (todo) => filterByStatus(todo) && filterByUserId(todo) && filterByTitle(todo),
  ),
)

function filterByStatus(todo: ExtendedTodo): boolean {
  const map: Record<typeof statusFilter.value, () => boolean> = {
    all: () => true,
    completed: () => todo.completed,
    in_progress: () => !todo.completed,
    favorites: () => todo.favorites,
  }
  return map[statusFilter.value]()
}

function filterByUserId(todo: ExtendedTodo): boolean {
  if (userFilter.value === 'all') return true
  return todo.userId === Number(userFilter.value)
}

function filterByTitle(todo: ExtendedTodo): boolean {
  return (
    searchQuery.value.trim() === '' ||
    todo.title.toLowerCase().startsWith(searchQuery.value.toLowerCase())
  )
}
</script>

<template>
  <div class="todos">
    <div class="todos__container">
      <div class="todos__header">
        <UiInput
          id="search"
          name="search"
          v-model="searchQuery"
          placeholder="Search"
          class="todos__search"
        />
        <div class="todos__filters">
          <UiSelect v-model="statusFilter" :options="statusOptions" name="status" />
          <UiSelect v-model="userFilter" :options="userOptions" name="user" />
        </div>
      </div>
      <div
        v-if="filteredTodos.length"
        class="todos__list"
        :class="{ 'todos__list--scrollable': filteredTodos.length > 5 }"
      >
        <TodoItem v-for="todo in filteredTodos" :key="todo.id" :todo="todo" />
      </div>

      <div v-else class="todos__empty">
        <p>No todos to display</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.todos {
  padding: 20px;
  font-family: 'Arial', sans-serif;

  @media (max-width: 768px) {
    padding: 16px;
  }

  &__container {
    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 8px 32px rgba(33, 150, 243, 0.15);
    border: 1px solid #90caf9;
    max-width: 800px;
    margin: 0 auto;

    @media (max-width: 768px) {
      padding: 20px;
    }

    @media (max-width: 480px) {
      padding: 16px;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    margin-bottom: 15px;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  }

  &__search {
    max-width: 300px;
    @media (max-width: 1200px) {
      max-width: 200px;
    }
    @media (max-width: 992px) {
      max-width: 300px;
    }
    @media (max-width: 768px) {
      margin: auto;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-top: 20px;

    &--scrollable {
      max-height: 400px;
      overflow-y: auto;
      padding-right: 8px;

      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: #e3f2fd;
        border-radius: 3px;
      }

      &::-webkit-scrollbar-thumb {
        background: #64b5f6;
        border-radius: 3px;
      }

      &::-webkit-scrollbar-thumb:hover {
        background: #1976d2;
      }
    }
  }

  &__empty {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 40px;
    color: #757575;
    font-size: 18px;
    width: 650px;
    height: 400px;

    @media (max-width: 1200px) {
      width: 560px;
    }

    @media (max-width: 992px) {
      width: 100%;
    }
  }

  &__filters {
    display: flex;
    align-items: center;
    gap: 20px;

    @media (max-width: 768px) {
      margin: 15px auto;
    }
  }
}
</style>
