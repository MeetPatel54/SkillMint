import { NavLink } from 'react-router-dom'
import { useSkillMint } from '../../hooks/useSkillMint.js'

const iconClassName = 'h-[18px] w-[18px]'

const navItems = [
  {
    to: '/',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="5" rx="2" />
        <rect x="13" y="10" width="8" height="11" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    to: '/resume-analyzer',
    label: 'Resume Analyzer',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
      </svg>
    ),
  },
  {
    to: '/match-score',
    label: 'Match Score',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M12 7v5l3 3" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
  {
    to: '/skill-gap',
    label: 'Skill Gap',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <path d="M4 19h16" />
        <path d="M6 15l4-4 3 3 5-6" />
        <path d="M18 8h-3V5" />
      </svg>
    ),
  },
  {
    to: '/preparation-plan',
    label: 'Preparation Plan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M8 2v4M16 2v4M3 10h18" />
        <path d="M8 14h3M8 17h6" />
      </svg>
    ),
  },
  {
    to: '/interview-prep',
    label: 'Interview Prep',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <path d="M5 18l-2 3V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    to: '/resume-enhancer',
    label: 'Resume Enhancer',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={iconClassName}>
        <path d="M12 3l1.9 5.8L20 10l-4.6 3.3L17 19l-5-3.3L7 19l1.6-5.7L4 10l6.1-1.2z" />
      </svg>
    ),
  },
]

export default function Sidebar() {
  const { sidebarCollapsed, setSidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen } = useSkillMint()

  return (
    <>
      {mobileSidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Close navigation"
        />
      ) : null}
      <aside
        className={`fixed left-0 top-[84px] z-40 h-[calc(100vh-84px)] px-3 transition duration-300 lg:sticky lg:top-[84px] lg:block ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div
          className={`glass-panel hide-scrollbar flex h-full flex-col overflow-y-auto rounded-[2rem] px-3 py-3 transition-all duration-300 ${
            sidebarCollapsed ? 'w-[96px]' : 'w-[286px]'
          }`}
        >
          <div className={`mb-5 flex items-center ${sidebarCollapsed ? 'justify-center px-0 pt-1' : 'justify-between px-2 pt-1'}`}>
            {!sidebarCollapsed ? (
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Workspace</p>
                <p className="mt-1 font-display text-lg font-semibold text-slate-950 dark:text-white">Career Command</p>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white/85 text-slate-700 transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
              aria-label="Collapse navigation"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                {sidebarCollapsed ? <path d="m9 18 6-6-6-6" /> : <path d="m15 18-6-6 6-6" />}
              </svg>
            </button>
          </div>

          <div className="space-y-2">
            {navItems.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  [
                    'group flex min-h-[56px] items-center rounded-[1.45rem] text-sm font-medium transition-all duration-200',
                    sidebarCollapsed ? 'justify-center px-0' : 'gap-3.5 px-3.5',
                    isActive
                      ? 'bg-mint-500 text-white shadow-[0_18px_36px_-22px_rgba(46,204,113,0.9)] dark:bg-mint-400 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-white/90 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900/80 dark:hover:text-white',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-200',
                        isActive
                          ? 'bg-white/18 text-white dark:bg-slate-950/12 dark:text-slate-950'
                          : 'bg-white/80 text-slate-700 ring-1 ring-slate-200/80 group-hover:bg-white dark:bg-slate-900/70 dark:text-slate-200 dark:ring-slate-800/90 dark:group-hover:bg-slate-900',
                      ].join(' ')}
                    >
                      {icon}
                    </span>
                    {!sidebarCollapsed ? (
                      <span className="flex min-w-0 flex-1 items-center">
                        <span className="truncate leading-none">{label}</span>
                      </span>
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="rounded-[1.6rem] bg-slate-900 p-4 text-white dark:bg-gradient-to-br dark:from-mint-500 dark:to-emerald-300 dark:text-slate-950">
              {!sidebarCollapsed ? (
                <>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/70 dark:text-slate-900/70">Premium boost</p>
                  <h3 className="mt-2 font-display text-lg font-semibold">Track readiness across every application</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70 dark:text-slate-900/70">
                    Keep role fit, resume edits, and interview prep in one polished workflow.
                  </p>
                </>
              ) : (
                <div className="flex justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-lg font-semibold dark:bg-slate-950/12">
                    +
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
