import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  function submit(e) {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    onAdd(t)
    setText('')
  }

  return (
    <form onSubmit={submit} className="mb-4">
      <div className="flex gap-2">
        <input
          className="flex-1 rounded-[5px] border border-zinc-200 px-4 py-2 outline-none"
          placeholder="Add a new task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-[5px] bg-brand-600 text-white px-4 py-2 hover:bg-brand-500"
        >
          Add
        </button>
      </div>
    </form>
  )
}
