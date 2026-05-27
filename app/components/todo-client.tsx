"use client";

import { FormEvent, useMemo, useState } from "react";

type Todo = {
  id: string;
  title: string;
  createdAt?: string;
  updatedAt?: string;
};

type TodoListResponse = {
  success: boolean;
  data?: Todo[];
  error?: string;
};

type TodoSingleResponse = {
  success: boolean;
  data?: Todo;
  error?: string;
};

type Props = {
  initialTodos: Todo[];
};

export default function TodoClient({ initialTodos }: Props) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [title, setTitle] = useState("");
  const [todoId, setTodoId] = useState("");
  const [foundTodo, setFoundTodo] = useState<Todo | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const todoCount = useMemo(() => todos.length, [todos]);

  const parseJsonSafe = async <T,>(res: Response): Promise<T | null> => {
    const text = await res.text();
    try {
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  };

  const refreshTodos = async () => {
    const res = await fetch("/api/todos", { cache: "no-store" });
    const json = await parseJsonSafe<TodoListResponse>(res);
    if (!res.ok || !json?.success || !json.data) {
      throw new Error(json?.error || "Failed to refresh todos");
    }
    setTodos(json.data);
  };

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });

      const json = await parseJsonSafe<TodoSingleResponse>(res);
      if (!res.ok || !json?.success) {
        throw new Error(json?.error || "Unable to create todo");
      }

      setTitle("");
      await refreshTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      setError("");

      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      const json = await parseJsonSafe<{ success: boolean; error?: string }>(res);

      if (!res.ok || !json?.success) {
        throw new Error(json?.error || "Unable to delete todo");
      }

      setTodos((prev) => prev.filter((t) => t.id !== id));
      if (foundTodo?.id === id) setFoundTodo(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  const handleGetById = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!todoId.trim()) {
      setError("Please enter a todo id.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setFoundTodo(null);

      const res = await fetch(`/api/todos/${todoId.trim()}`, {
        cache: "no-store",
      });

      const json = await parseJsonSafe<TodoSingleResponse>(res);
      if (!res.ok || !json?.success || !json?.data) {
        throw new Error(json?.error || "Todo not found");
      }

      setFoundTodo(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <form
          onSubmit={handleCreate}
          className="rounded-xl border border-zinc-700 bg-zinc-800/80 p-4"
        >
          <h2 className="text-lg font-semibold text-orange-400">Create Todo</h2>
          <input
            className="mt-3 w-full rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none ring-orange-400 placeholder:text-zinc-500 focus:ring-2"
            placeholder="Buy groceries"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-3 rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Saving..." : "Add Todo"}
          </button>
        </form>

        <form
          onSubmit={handleGetById}
          className="rounded-xl border border-zinc-700 bg-zinc-800/80 p-4"
        >
          <h2 className="text-lg font-semibold text-orange-400">Get Todo By ID</h2>
          <input
            className="mt-3 w-full rounded-lg border border-zinc-600 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none ring-orange-400 placeholder:text-zinc-500 focus:ring-2"
            placeholder="Paste todo id"
            value={todoId}
            onChange={(e) => setTodoId(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-3 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Searching..." : "Find Todo"}
          </button>
          {foundTodo && (
            <p className="mt-3 rounded-md border border-orange-500/40 bg-zinc-900 px-3 py-2 text-sm text-orange-300">
              Found: <span className="font-semibold">{foundTodo.title}</span>
            </p>
          )}
        </form>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {error}
        </p>
      )}

      <section className="rounded-xl border border-zinc-700 bg-zinc-800/70 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-orange-400">Todos</h2>
          <span className="rounded-full bg-zinc-700 px-3 py-1 text-xs font-medium text-zinc-200">
            {todoCount} item{todoCount === 1 ? "" : "s"}
          </span>
        </div>

        {todos.length === 0 ? (
          <p className="text-sm text-zinc-400">No todos yet. Create one above.</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-zinc-100">{todo.title}</p>
                  <p className="mt-1 truncate text-xs text-zinc-400">{todo.id}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(todo.id)}
                  disabled={deletingId === todo.id || loading}
                  className="shrink-0 rounded-lg border border-red-500/50 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deletingId === todo.id ? "Deleting..." : "Delete"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
