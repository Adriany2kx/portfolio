export function Secret() {
  return (
    <div className="space-y-6">
        <h1 className="text-xl font-semibold">You found me</h1>
        <p className="text-text-muted">
          Nice work, explorer. You discovered the secret page.
        </p>
        <p className="text-text-muted">
          There are more secrets hidden around this site. Keep looking.
        </p>
        <div className="pt-4">
          <span className="text-4xl" title="Rimuru approves">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="inline-block">
              <ellipse cx="20" cy="22" rx="16" ry="14" fill="#5BB5E8"/>
              <ellipse cx="14" cy="20" rx="3" ry="4" fill="#1a1a1a"/>
              <ellipse cx="26" cy="20" rx="3" ry="4" fill="#1a1a1a"/>
              <ellipse cx="14" cy="19" rx="1.5" ry="2" fill="#fff"/>
              <ellipse cx="26" cy="19" rx="1.5" ry="2" fill="#fff"/>
              <path d="M16 26 Q20 29 24 26" stroke="#1a1a1a" strokeWidth="1.5" fill="none"/>
            </svg>
          </span>
        </div>
      </div>
  )
}
