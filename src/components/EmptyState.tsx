interface EmptyStateProps {
  hasFilters: boolean
  onNewTodo: () => void
}

export function EmptyState({ hasFilters, onNewTodo }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-5xl mb-4">{hasFilters ? '🔍' : '✅'}</span>
      <h3 className="text-base font-medium text-slate-600 mb-1">
        {hasFilters ? '没有符合条件的待办' : '还没有待办事项'}
      </h3>
      <p className="text-sm text-slate-400 mb-6">
        {hasFilters ? '试试调整筛选条件' : '点击下方按钮开始添加你的第一个任务'}
      </p>
      {!hasFilters && (
        <button
          onClick={onNewTodo}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          + 新建待办
        </button>
      )}
    </div>
  )
}
