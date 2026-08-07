import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useClickCounter } from '../hooks/useEasterEggs'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/tools', label: 'Tools' },
  { to: '/thoughts', label: 'Thoughts' },
]

export function Nav() {
  const [eggFound, setEggFound] = useState(false)
  const handleLogoClick = useClickCounter(7, () => setEggFound(true))

  return (
    <nav className="fixed left-0 top-0 h-full w-48 border-r border-border hidden md:flex flex-col px-6 py-8">
      {/* Hidden clickable area for easter egg */}
      <button
        onClick={handleLogoClick}
        className="text-left mb-10 cursor-default select-none"
        aria-label="Navigation header"
      >
        {eggFound ? (
          <span className="text-sm text-text-muted">You found a secret</span>
        ) : (
          <span className="w-2 h-2 bg-text-faint rounded-full inline-block opacity-30" title="..." />
        )}
      </button>

      <ul className="flex flex-col gap-0.5 flex-1">
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `block py-1.5 text-sm tracking-tight ${
                  isActive
                    ? 'text-text font-medium'
                    : 'text-text-faint hover:text-text-muted'
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 text-sm text-text-faint">
        <a href="https://github.com/Adriany2kx" className="hover:text-text-muted">GH</a>
        <a href="https://linkedin.com/in/adrian-nnaobi" className="hover:text-text-muted">LI</a>
        <a href="mailto:nnaobiadrian@gmail.com" className="hover:text-text-muted">EM</a>
      </div>

      {/* Hidden Rimuru - barely visible */}
      <NavLink
        to="/secret"
        className="absolute bottom-2 right-2 opacity-[0.03] hover:opacity-20 transition-opacity"
        aria-label="Hidden link"
      >
        <svg width="12" height="12" viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="22" rx="16" ry="14" fill="#5BB5E8"/>
        </svg>
      </NavLink>
    </nav>
  )
}
