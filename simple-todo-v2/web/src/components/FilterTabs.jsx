const TABS = [
  { key: 'all', label: 'all' },
  { key: 'active', label: 'active' },
  { key: 'done', label: 'done' },
]

export default function FilterTabs({ value, onChange }) {
  return (
    <div className="mb-4">
      <div className="inline-flex items-center rounded-lg border border-brand-500/60 overflow-hidden">
        {TABS.map((t, i) => {
          const active = value === t.key
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className={
                `px-4 py-2 text-sm capitalize ${
                  active ? 'bg-brand-500 text-white' : 'text-brand-600 hover:bg-brand-500/10'
                } ${i !== TABS.length - 1 ? 'border-r border-brand-500/60' : ''}`
              }
            >
              {t.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

