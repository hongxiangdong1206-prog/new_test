interface HeaderProps {
  totalCount: number
  activeCount: number
  onNewTodo: () => void
}

export function Header({ totalCount, activeCount, onNewTodo }: HeaderProps) {
  return (
    <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl">📝</span>
        <div>
          <h1 className="text-xl font-bold text-slate-800 leading-none">My Todos</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {activeCount} 待完成 · 共 {totalCount} 项
          </p>
        </div>
      </div>
      <button
        onClick={onNewTodo}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
      >
        <span className="text-base leading-none">+</span>
        新建
      </button>
    </div>
  )
}
