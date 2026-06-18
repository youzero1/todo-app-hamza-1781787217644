import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo, Sparkles } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Filter, Priority, Todo } from '@/types';
import { uid } from '@/lib/utils';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos.v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string, priority: Priority) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const t: Todo = {
      id: uid(),
      text: trimmed,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTodos((prev) => [t, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTodo = (id: string, text: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;
  const completed = todos.length - remaining;

  return (
    <div className="min-h-full py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand text-white shadow-lg shadow-indigo-200 mb-4">
            <ListTodo className="w-7 h-7" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 tracking-tight">My Tasks</h1>
          <p className="text-slate-500 mt-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-brand" />
            Stay organized and productive
          </p>
        </header>

        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl shadow-indigo-100/50 border border-white p-6">
          <TodoInput onAdd={addTodo} />

          <div className="mt-6">
            <FilterBar
              filter={filter}
              onChange={setFilter}
              remaining={remaining}
              completed={completed}
              onClearCompleted={clearCompleted}
            />
          </div>

          <ul className="mt-4 space-y-2">
            {filtered.length === 0 ? (
              <li className="text-center py-12 text-slate-400">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                <p className="font-medium">
                  {filter === 'completed'
                    ? 'No completed tasks yet'
                    : filter === 'active'
                    ? 'No active tasks. Nice work!'
                    : 'No tasks yet. Add your first one above!'}
                </p>
              </li>
            ) : (
              filtered.map((t) => (
                <TodoItem
                  key={t.id}
                  todo={t}
                  onToggle={toggleTodo}
                  onRemove={removeTodo}
                  onUpdate={updateTodo}
                />
              ))
            )}
          </ul>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Your tasks are saved locally in your browser.
        </p>
      </div>
    </div>
  );
}
