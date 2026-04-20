import { format, isPast, parseISO, isToday } from 'date-fns'
import type { Todo } from '../types/todo'

const PRIORITY_STYLES = {
  high: { border: 'border-l-red-500', badge: 'bg-red-100 text-red-700', label: '高' },
  medium: { border: 'border-l-yellow-400', badge: 'bg-yellow-100 text-yellow-700', label: '中' },
  low: { border: 'border-l-blue-400', badge: 'bg-blue-100 text-blue-700', label: '低' },
}

interface TodoCardProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export function TodoCard({ todo, onToggle, onEdit, onDelete }: TodoCardProps) {
  const p = PRIORITY_STYLES[todo.priority]

  const dueDateDisplay = () => {
    if (!todo.dueDate) return null
    const date = parseISO(todo.dueDate)
    const overdue = !todo.completed && isPast(date) && !isToday(date)
    const label = isToday(date) ? '今天' : format(date, 'MM/dd')
    return (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
        overdue ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'
      }`}>
        📅 {label}{overdue ? ' 已逾期' : ''}
      </span>
    )
  }

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 ${p.border} p-4 flex flex-col gap-3 ${todo.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="mt-0.5 w-4 h-4 accent-indigo-600 cursor-pointer flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium text-slate-800 leading-snug ${todo.completed ? 'line-through text-slate-400' : ''}`}>
            {todo.title}
          </p>
          {todo.description && (
            <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">{todo.description}</p>
          )}
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(todo)}
            title="编辑"
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors text-sm"
          >
            ✏️
          </button>
          <button
            onClick={() => {
              if (confirm(`确认删除「${todo.title}」？`)) onDelete(todo.id)
            }}
            title="删除"
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {todo.completed && (
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-green-100 text-green-700">
            ✓ 已完成
          </span>
        )}
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.badge}`}>
          {p.label}优先级
        </span>
        {todo.category && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
            🏷️ {todo.category}
          </span>
        )}
        {dueDateDisplay()}
      </div>

      <p className="text-xs text-slate-300">
        创建于 {format(parseISO(todo.createdAt), 'yyyy/MM/dd HH:mm')}
      </p>
    </div>
  )
}
