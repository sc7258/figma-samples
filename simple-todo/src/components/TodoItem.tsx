"use client";

import Card from "./ui/Card";
import SquareCheckbox from "./ui/SquareCheckbox";
import IconButton from "./ui/IconButton";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

const EditIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L14.732 5.232z"></path></svg>
);

const DeleteIcon = () => (
  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
);


export default function TodoItem({ todo, toggleTodo, deleteTodo }: TodoItemProps) {
  return (
    <div className="group flex items-center justify-between py-2">
      <label className="flex items-center gap-4 cursor-pointer select-none">
        <SquareCheckbox
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span
          className={`uppercase leading-none ${
            todo.completed
              ? "line-through text-dark-gray/50 font-normal text-[20px]"
              : "text-dark-gray font-medium text-[20px]"
          }`}
        >
          {todo.text}
        </span>
      </label>
      <div className="flex items-center gap-2">
        <IconButton aria-label="Edit" title="Edit">
          <EditIcon />
        </IconButton>
        <IconButton aria-label="Delete" title="Delete" onClick={() => deleteTodo(todo.id)}>
          <DeleteIcon />
        </IconButton>
      </div>
    </div>
  );
}
