import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'בית' },
  { to: '/about', label: 'אודות' },
  { to: '/prayer-times', label: 'זמני תפילה' },
  { to: '/torah-lessons', label: 'שיעורי תורה' },
  { to: '/bar-mitzvah', label: 'בר מצוות' },
  { to: '/gallery', label: 'גלריה' },
  { to: '/donations', label: 'תרומות' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-navy text-cream shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-2xl group-hover:bg-gold-light transition">
            ✡
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold leading-tight">בית הכנסת נווה שמואל</h1>
            <p className="text-xs md:text-sm text-gold-light">ראשון לציון • משנת 1958</p>
          </div>
        </Link>

        <button
          className="md:hidden p-2 text-gold"
          onClick={() => setOpen(!open)}
          aria-label="תפריט"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-gold text-navy'
                    : 'hover:bg-navy-light hover:text-gold-light'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="md:hidden border-t border-navy-light bg-navy">
          <div className="flex flex-col px-4 py-2">
            {links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-base font-medium transition ${
                    isActive
                      ? 'bg-gold text-navy'
                      : 'hover:bg-navy-light hover:text-gold-light'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
