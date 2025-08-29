export default function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-[5px] border border-zinc-200">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="size-5 accent-brand-600"
      />
      <span className={`flex-1 ${todo.done ? 'line-through text-zinc-400' : ''}`}>
        {todo.text}
      </span>
      <button
        className="text-red-500 hover:text-red-600"
        onClick={() => onRemove(todo.id)}
        aria-label="delete"
      >
        ✕
      </button>
    </div>
  )
}
