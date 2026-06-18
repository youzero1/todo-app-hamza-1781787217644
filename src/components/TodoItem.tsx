import { useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import clsx from 'clsx';
import type { Priority, Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
};

const priorityStyles: Record<Priority, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-amber-500',
  high: 'bg-rose-500',
};

const priorityLabel: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function TodoItem({ todo, onToggle, onRemove, onUpdate }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onUpdate(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setEditing(false);
  };

  const cancel = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 p-3 rounded-xl border transition-all',
        todo.completed
          ? 'bg-slate-50 border-slate-100'
          : 'bg-white border-slate-200 hover:border-brand/30 hover:shadow-sm'
      )}
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as complete'}
        className={clsx(
          'shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-brand border-brand text-white'
            : 'border-slate-300 hover:border-brand'
        )}
      >
        {todo.completed && <Check className="w-4 h-4" />}
      </button>

      <span
        className={clsx('w-2 h-2 rounded-full shrink-0', priorityStyles[todo.priority])}
        title={priorityLabel[todo.priority] + ' priority'}
      />

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') save();
            if (e.key === 'Escape') cancel();
          }}
          onBlur={save}
          className="flex-1 px-2 py-1 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand text-slate-800"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={clsx(
            'flex-1 text-slate-800 select-none cursor-pointer',
            todo.completed && 'line-through text-slate-400'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              type="button"
              onMouseDown={(e: React.MouseEvent) => e.preventDefault()}
              onClick={save}
              className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50"
              aria-label="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e: React.MouseEvent) => e.preventDefault()}
              onClick={cancel}
              className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
            aria-label="Edit"
          >
            <Pencil className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onRemove(todo.id)}
          className="p-1.5 rounded-md text-rose-500 hover:bg-rose-50"
          aria-label="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
}
