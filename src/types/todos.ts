export interface TodosState {
  todos: Todo[]
  isLoading: boolean
}

export interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

export interface ExtendedTodo extends Todo {
  favorites: boolean
}
