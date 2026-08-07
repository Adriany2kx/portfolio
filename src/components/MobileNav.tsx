import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Work' },
  { to: '/experience', label: 'Exp' },
  { to: '/tools', label: 'Tools' },
  { to: '/thoughts', label: 'Blog' },
]

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-bg border-t border-border md:hidden">
      <ul className="flex justify-around py-3">
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `block px-4 py-3 text-xs tracking-tight min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  isActive ? 'text-text font-medium' : 'text-text-faint'
                }`
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Hidden Rimuru - tap the void between nav items */}
      <NavLink
        to="/secret"
        className="absolute top-1 right-2 opacity-[0.03] active:opacity-30"
        aria-label="Hidden"
      >
        <svg width="10" height="10" viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="22" rx="16" ry="14" fill="#5BB5E8"/>
        </svg>
      </NavLink>
    </nav>
  )
}
