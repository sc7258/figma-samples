"use client";

import { useMemo } from "react";
import TodoItem from "./TodoItem";
import Button from "./ui/Button";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  clearCompleted: () => void;
  remaining: number;
  filter: "all" | "active" | "completed";
  search: string;
}

export default function TodoList({
  todos,
  toggleTodo,
  deleteTodo,
  clearCompleted,
  remaining,
  filter,
  search,
}: TodoListProps) {
  
  const filteredTodos = useMemo(() => {
    let list = todos;
    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "completed") list = list.filter((t) => t.completed);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((t) => t.text.toLowerCase().includes(q));
    }
    return list;
  }, [todos, filter, search]);

  const completedCount = todos.length - remaining;

  const isEmpty = filteredTodos.length === 0;

  return (
    <div>
      <div className="mb-4 flex items-center justify-end gap-3">
        <div className="text-sm text-gray-500 whitespace-nowrap">{remaining} items left</div>
      </div>

      {isEmpty ? (
        <div className="w-[520px] mx-auto flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 grid place-items-center mb-4">
            <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 12v7a2 2 0 0 1-2 2H6l-4 3V5a2 2 0 0 1 2-2h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="uppercase text-[20px] leading-none text-dark-gray/60">Empty...</div>
        </div>
      ) : (
        <div className="border-t border-primary/50 divide-y divide-primary/50">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>
      )}

      <div className="mt-4 flex justify-end">
        {completedCount > 0 && (
          <Button variant="text" color="danger" onClick={clearCompleted} className="text-sm">
            Clear completed
          </Button>
        )}
      </div>
    </div>
  );
}
