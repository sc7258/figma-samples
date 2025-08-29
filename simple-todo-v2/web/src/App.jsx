import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import FilterTabs from './components/FilterTabs'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const STORAGE_KEY = 'todos-v2'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(text) {
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, done: false, createdAt: Date.now() },
      ...prev,
    ])
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter(t => t.id !== id))
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = todos
    if (filter === 'active') list = list.filter(t => !t.done)
    if (filter === 'done') list = list.filter(t => t.done)
    if (!q) return list
    return list.filter(t => t.text.toLowerCase().includes(q))
  }, [todos, query, filter])

  const doneCount = todos.filter(t => t.done).length

  return (
    <div className="app-container">
      <Header />
      <div className="flex items-center justify-between mb-2 text-sm text-zinc-500">
        <div>Total: {todos.length}</div>
        <div>Done: {doneCount}</div>
      </div>
      <SearchBar value={query} onChange={setQuery} />
      <FilterTabs value={filter} onChange={setFilter} />
      <TodoInput onAdd={addTodo} />
      <TodoList items={filtered} onToggle={toggleTodo} onRemove={removeTodo} />
    </div>
  )
}
