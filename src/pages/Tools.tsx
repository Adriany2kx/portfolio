import tools from '../data/tools.json'

export function Tools() {
  return (
    <div className="relative">
      <h1 className="text-xl font-semibold mb-10">Tools</h1>
      <div className="space-y-6">
        {Object.entries(tools).map(([category, items]) => (
          <div key={category}>
            <h2 className="text-sm font-medium text-text-faint uppercase tracking-wide mb-2">{category}</h2>
            <p className="text-text-muted">{items.join(', ')}</p>
          </div>
        ))}
      </div>

      {/* Hidden Rimuru - hover reveals */}
      <span
        className="absolute -right-8 top-1/2 opacity-[0.02] hover:opacity-30 transition-opacity cursor-help"
        title="Slime?"
      >
        <svg width="20" height="20" viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="22" rx="16" ry="14" fill="#5BB5E8"/>
          <ellipse cx="14" cy="20" rx="2" ry="3" fill="#1a1a1a"/>
          <ellipse cx="26" cy="20" rx="2" ry="3" fill="#1a1a1a"/>
        </svg>
      </span>
    </div>
  )
}
