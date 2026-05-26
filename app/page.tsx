import Button from "./components/button";
import TodoClient from "./components/todo-client";

type Todo = {
  id: string;
  title: string;
  createdAt?: string;
  updatedAt?: string;
};

type TodoApiResponse = {
  success: boolean;
  data?: Todo[];
};

const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  return "http://localhost:3000";
};

async function getTodos(): Promise<Todo[]> {
  try {
    const res = await fetch(`${getBaseUrl()}/api/todos`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const json: TodoApiResponse = await res.json();

    return json.success && json.data ? json.data : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const todos = await getTodos();

  const res = await fetch(
    "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10"
  );

  const data = await res.json();

  console.log(data);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-3xl p-6 md:p-10">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl shadow-black/30 md:p-8">
          <h1 className="text-3xl font-bold text-orange-400 md:text-4xl">
            Todo API UI
          </h1>

          <p className="mt-4 text-zinc-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <Button />

          <TodoClient initialTodos={todos} />
        </div>
      </section>
    </main>
  );
}