import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useSkillMint } from '../../hooks/useSkillMint.js'

const toneStyles = {
  default: 'border-mint-200/70 bg-white/95 dark:border-mint-500/20 dark:bg-slate-900/95',
  error: 'border-rose-200/70 bg-rose-50/95 dark:border-rose-500/20 dark:bg-rose-950/40',
}

export default function ToastViewport() {
  const { toasts } = useSkillMint()

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-70 flex w-full max-w-sm flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Motion.div
            key={toast.id}
            className={`pointer-events-auto rounded-3xl border px-4 py-3 shadow-xl ${toneStyles[toast.tone]}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
          >
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{toast.title}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{toast.description}</p>
          </Motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
