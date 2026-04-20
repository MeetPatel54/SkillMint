import { NavLink } from 'react-router-dom'
import { useSkillMint } from '../../hooks/useSkillMint.js'
import Button from '../ui/Button.jsx'

function ThemeToggle() {
  const { theme, setTheme } = useSkillMint()

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-slate-700 transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-900"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '☀' : '☾'}
    </button>
  )
}

export default function Navbar({ onMenuClick }) {
  const { user, profileMenuOpen, setProfileMenuOpen, logout } = useSkillMint()

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 px-4 py-4 backdrop-blur-xl dark:border-slate-900/80 dark:bg-slate-950/65 sm:px-6">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/85 text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
            aria-label="Open navigation"
          >
            ☰
          </button>
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-500 text-lg font-bold text-white shadow-[0_16px_38px_-18px_rgba(46,204,113,0.95)]">
              S
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-slate-950 dark:text-white">SkillMint</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">AI Interview Operating System</p>
            </div>
          </NavLink>
        </div>

        <nav className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/85 p-1.5 text-sm shadow-[0_12px_30px_-24px_rgba(15,23,42,0.35)] dark:border-slate-800 dark:bg-slate-900/75 md:flex">
          {[
            ['/', 'Dashboard'],
            ['/features', 'Features'],
            ['/pricing', 'Pricing'],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                [
                  'rounded-full px-4 py-2.5 font-medium transition-colors duration-200',
                  isActive
                    ? 'bg-mint-500 text-white shadow-[0_14px_28px_-18px_rgba(46,204,113,0.95)] dark:bg-mint-400 dark:text-slate-950'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white',
                ].join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button as={NavLink} to="/resume-analyzer" className="hidden sm:inline-flex">
            Start Analysis
          </Button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-left dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white dark:bg-mint-500">
                {user.initials}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user.plan}</p>
              </div>
            </button>
            {profileMenuOpen ? (
              <div className="absolute right-0 mt-3 w-56 rounded-[1.5rem] border border-slate-200 bg-white/95 p-2 shadow-xl dark:border-slate-800 dark:bg-slate-950/95">
                <NavLink
                  to="/profile"
                  className="block rounded-2xl px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                  onClick={() => setProfileMenuOpen(false)}
                >
                  My Profile
                </NavLink>
                <button
                  type="button"
                  className="block w-full rounded-2xl px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  Settings
                </button>
                <button
                  type="button"
                  className="block w-full rounded-2xl px-4 py-3 text-left text-sm text-rose-600 transition hover:bg-rose-50 dark:hover:bg-rose-950/40"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
