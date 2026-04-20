import { motion as Motion } from 'framer-motion'

export default function ProgressCircle({ value, label = 'SkillMint Score', size = 180 }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (value / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(148, 163, 184, 0.15)"
          strokeWidth="16"
          fill="transparent"
        />
        <Motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#skillmint-ring)"
          strokeWidth="16"
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="skillmint-ring" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#2ecc71" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <p className="font-display text-4xl font-semibold text-slate-900 dark:text-white">{value}%</p>
        <p className="mt-1 text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  )
}
