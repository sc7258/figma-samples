export default function Header() {
  function toggleDark() {
    const el = document.documentElement
    el.classList.toggle('dark')
  }
  return (
    <header className="mb-6 flex items-center justify-between">
      <h1 className="text-[26px] leading-10 font-medium" style={{color:'#252525'}}>
        TODO LIST
      </h1>
      <button
        type="button"
        onClick={toggleDark}
        className="text-sm rounded-md border px-3 py-1 border-zinc-300 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
        aria-label="Toggle dark mode"
      >
        Dark
      </button>
    </header>
  )
}
