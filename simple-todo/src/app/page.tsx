"use client";

import TopBar from "@/components/TopBar";
import TodoList from "@/components/TodoList";
import { useMemo, useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn Next.js and Tailwind CSS", completed: false },
    { id: 2, text: "Build a beautiful Todo App", completed: true },
    { id: 3, text: "Deploy it to Vercel", completed: false },
    { id: 4, text: "Get a good grade", completed: false },
  ]);

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: Date.now(), text: trimmed, completed: false },
      ...prev,
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const remaining = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [search, setSearch] = useState("");

  return (
    <main className="bg-light-gray min-h-screen">
      <TopBar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
      />
      <div className="p-6 md:p-10">
        <div className="relative w-[var(--container-width)] mx-auto">
          <div className="w-[var(--list-width)] mx-auto mt-[30px]">
            <TodoList
              todos={todos}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
              clearCompleted={clearCompleted}
              remaining={remaining}
              filter={filter}
              search={search}
            />
          </div>
          {/* Floating Add Button */}
          <button
            onClick={() => {
              const text = window.prompt("Add a new note");
              if (text) addTodo(text);
            }}
            className="absolute right-0 bottom-0 w-[50px] h-[50px] rounded-full bg-primary shadow-[0_0_4px_0_#6C63FF] grid place-items-center"
            title="Add"
          >
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}
