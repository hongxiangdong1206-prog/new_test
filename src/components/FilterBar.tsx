import type { FilterStatus, Priority, SortBy } from '../types/todo'

interface FilterBarProps {
  searchQuery: string
  filterStatus: FilterStatus
  filterPriority: Priority | 'all'
  filterCategory: string
  sortBy: SortBy
  categories: string[]
  onSearch: (q: string) => void
  onFilterStatus: (s: FilterStatus) => void
  onFilterPriority: (p: Priority | 'all') => void
  onFilterCategory: (c: string) => void
  onSort: (s: SortBy) => void
}

export function FilterBar({
  searchQuery, filterStatus, filterPriority, filterCategory, sortBy,
  categories, onSearch, onFilterStatus, onFilterPriority, onFilterCategory, onSort,
}: FilterBarProps) {
  return (
    <div className="bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap gap-3 items-center">
      <div className="relative flex-1 min-w-48">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
        <input
          type="text"
          placeholder="搜索待办事项..."
          value={searchQuery}
          onChange={e => onSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      <select
        value={filterStatus}
        onChange={e => onFilterStatus(e.target.value as FilterStatus)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
      >
        <option value="all">全部状态</option>
        <option value="active">待完成</option>
        <option value="completed">已完成</option>
      </select>

      <select
        value={filterPriority}
        onChange={e => onFilterPriority(e.target.value as Priority | 'all')}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
      >
        <option value="all">全部优先级</option>
        <option value="high">🔴 高</option>
        <option value="medium">🟡 中</option>
        <option value="low">🔵 低</option>
      </select>

      <select
        value={filterCategory}
        onChange={e => onFilterCategory(e.target.value)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
      >
        <option value="all">全部分类</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={e => onSort(e.target.value as SortBy)}
        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
      >
        <option value="createdAt">按创建时间</option>
        <option value="dueDate">按截止日期</option>
        <option value="priority">按优先级</option>
      </select>
    </div>
  )
}
