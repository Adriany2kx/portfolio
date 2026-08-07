export function Thoughts() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-10">Thoughts</h1>
      <p className="text-text-muted">
        Nothing here yet.{' '}
        <span
          className="inline-block opacity-[0.04] hover:opacity-40 transition-opacity cursor-help align-middle"
          title="Keep exploring..."
        >
          <svg width="14" height="14" viewBox="0 0 40 40" fill="none" className="inline">
            <ellipse cx="20" cy="22" rx="16" ry="14" fill="#5BB5E8"/>
          </svg>
        </span>
      </p>
    </div>
  )
}
