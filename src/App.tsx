import { useState, useMemo } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { Header } from './components/Header'
import { FilterBar } from './components/FilterBar'
import { TodoCard } from './components/TodoCard'
import { TodoForm } from './components/TodoForm'
import { EmptyState } from './components/EmptyState'
import type { Todo, Priority, FilterStatus, SortBy } from './types/todo'

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 }

export default function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<SortBy>('createdAt')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  const categories = useMemo(
    () => [...new Set(todos.map(t => t.category).filter(Boolean))],
    [todos]
  )

  const filteredTodos = useMemo(() => {
    let result = todos

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
      )
    }
    if (filterStatus === 'active') result = result.filter(t => !t.completed)
    if (filterStatus === 'completed') result = result.filter(t => t.completed)
    if (filterPriority !== 'all') result = result.filter(t => t.priority === filterPriority)
    if (filterCategory !== 'all') result = result.filter(t => t.category === filterCategory)

    return [...result].sort((a, b) => {
      if (sortBy === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      if (sortBy === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return a.dueDate.localeCompare(b.dueDate)
      }
      return b.createdAt.localeCompare(a.createdAt)
    })
  }, [todos, searchQuery, filterStatus, filterPriority, filterCategory, sortBy])

  const hasFilters =
    searchQuery.trim() !== '' ||
    filterStatus !== 'all' ||
    filterPriority !== 'all' ||
    filterCategory !== 'all'

  const addTodo = (data: Omit<Todo, 'id' | 'createdAt'>) => {
    const newTodo: Todo = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setTodos([newTodo, ...todos])
  }

  const updateTodo = (data: Omit<Todo, 'id' | 'createdAt'>) => {
    if (!editingTodo) return
    setTodos(todos.map(t => (t.id === editingTodo.id ? { ...t, ...data } : t)))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const toggleComplete = (id: string) => {
    setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const openEdit = (todo: Todo) => {
    setEditingTodo(todo)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTodo(null)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header
        totalCount={todos.length}
        activeCount={todos.filter(t => !t.completed).length}
        onNewTodo={() => { setEditingTodo(null); setModalOpen(true) }}
      />
      <FilterBar
        searchQuery={searchQuery}
        filterStatus={filterStatus}
        filterPriority={filterPriority}
        filterCategory={filterCategory}
        sortBy={sortBy}
        categories={categories}
        onSearch={setSearchQuery}
        onFilterStatus={setFilterStatus}
        onFilterPriority={setFilterPriority}
        onFilterCategory={setFilterCategory}
        onSort={setSortBy}
      />

      <main className="flex-1 px-6 py-6 max-w-7xl mx-auto w-full">
        {filteredTodos.length === 0 ? (
          <EmptyState
            hasFilters={hasFilters}
            onNewTodo={() => { setEditingTodo(null); setModalOpen(true) }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTodos.map(todo => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={toggleComplete}
                onEdit={openEdit}
                onDelete={deleteTodo}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <TodoForm
          todo={editingTodo}
          categories={categories}
          onSubmit={editingTodo ? updateTodo : addTodo}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
