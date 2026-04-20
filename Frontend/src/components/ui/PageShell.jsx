import { motion as Motion } from 'framer-motion'

export default function PageShell({ eyebrow, title, description, actions, children }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-8"
    >
      <section className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 px-6 py-7 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/60 sm:px-8">
        <div className="pattern-grid absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex rounded-full bg-mint-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
              {eyebrow}
            </span>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">{description}</p>
          </div>
          {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
        </div>
      </section>
      {children}
    </Motion.div>
  )
}
