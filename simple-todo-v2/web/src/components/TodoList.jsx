import TodoItem from './TodoItem'

export default function TodoList({ items, onToggle, onRemove }) {
  if (!items.length) {
    return (
      <div className="text-center text-zinc-400 py-6">No items</div>
    )
  }
  return (
    <div className="grid gap-2">
      {items.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onRemove={onRemove} />
      ))}
    </div>
  )
}

