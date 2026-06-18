import clsx from 'clsx';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  onChange: (f: Filter) => void;
  remaining: number;
  completed: number;
  onClearCompleted: () => void;
};

const tabs: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  onChange,
  remaining,
  completed,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="text-sm text-slate-500">
        <span className="font-semibold text-slate-700">{remaining}</span>{' '}
        {remaining === 1 ? 'task' : 'tasks'} remaining
      </div>

      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => onChange(t.value)}
            className={clsx(
              'px-3 py-1 text-sm rounded-md font-medium transition-colors',
              filter === t.value
                ? 'bg-white text-brand shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completed === 0}
        className="text-sm text-slate-500 hover:text-rose-600 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Clear completed
      </button>
    </div>
  );
}
