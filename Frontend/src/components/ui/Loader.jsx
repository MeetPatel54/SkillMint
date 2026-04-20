import { motion as Motion } from 'framer-motion'

export default function Loader({ label = 'Preparing your workspace...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
      <div className="relative flex h-18 w-18 items-center justify-center">
        <Motion.div
          className="absolute inset-0 rounded-full border border-mint-300/60"
          animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.1, 0.45] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
        <Motion.div
          className="h-12 w-12 rounded-full bg-mint-500 shadow-[0_12px_35px_-14px_rgba(46,204,113,1)]"
          animate={{ scale: [0.92, 1.02, 0.92], rotate: [0, 90, 180, 270, 360] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{label}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">SkillMint is scoring fit, mapping gaps, and building your prep plan.</p>
      </div>
    </div>
  )
}
