export type Priority = 'high' | 'medium' | 'low'

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: Priority
  category: string
  dueDate?: string
  createdAt: string
}

export type FilterStatus = 'all' | 'active' | 'completed'
export type SortBy = 'createdAt' | 'dueDate' | 'priority'
