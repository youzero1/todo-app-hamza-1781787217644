import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';
import type { Priority } from '@/types';

type TodoInputProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorities: { value: Priority; label: string; classes: string }[] = [
  { value: 'low', label: 'Low', classes: 'bg-emerald-100 text-emerald-700 ring-emerald-300' },
  { value: 'medium', label: 'Medium', classes: 'bg-amber-100 text-amber-700 ring-amber-300' },
  { value: 'high', label: 'High', classes: 'bg-rose-100 text-rose-700 ring-rose-300' },
];

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const submit = () => {
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
    setPriority('medium');
  };

  return (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') submit();
          }}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-slate-800 placeholder:text-slate-400"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!text.trim()}
          className="px-4 py-3 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <div className="flex gap-2 mt-3">
        <span className="text-xs text-slate-500 self-center mr-1">Priority:</span>
        {priorities.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={clsx(
              'px-2.5 py-1 rounded-full text-xs font-medium ring-1 transition-all',
              priority === p.value
                ? p.classes + ' ring-2 scale-105'
                : 'bg-slate-50 text-slate-500 ring-slate-200 hover:bg-slate-100'
            )}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
