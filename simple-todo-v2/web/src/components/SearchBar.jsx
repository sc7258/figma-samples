export default function SearchBar({ value, onChange }) {
  return (
    <div className="w-full mb-4">
      <div className="flex items-center gap-2 rounded-[5px] border border-brand-500 px-4 h-[38px]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M21 21l-4.35-4.35" stroke="#6C63FF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="11" cy="11" r="7" stroke="#6C63FF" strokeWidth="2" />
        </svg>
        <input
          className="flex-1 outline-none bg-transparent placeholder-muted text-[16px]"
          placeholder="Search note..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  )
}
