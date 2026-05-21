import clsx from 'clsx';
import type { Filter } from '@/types';
import { Trash2, CheckCheck } from 'lucide-react';

type FilterBarProps = {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  completedCount: number;
  onClearCompleted: () => void;
  onToggleAll: () => void;
  totalCount: number;
};

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export default function FilterBar({
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted,
  onToggleAll,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-2.5 mb-4">
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={clsx(
              'px-3 py-1 rounded-lg text-xs font-medium transition-all',
              filter === f.value
                ? 'bg-brand text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {totalCount > 0 && (
          <button
            onClick={onToggleAll}
            title="Toggle all"
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-brand transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5" />
          </button>
        )}
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1 text-xs text-danger hover:opacity-80 transition-opacity"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear done</span>
          </button>
        )}
      </div>
    </div>
  );
}
