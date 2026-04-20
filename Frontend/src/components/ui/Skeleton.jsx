import { cn } from '../../utils/classNames.js'

export default function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/80', className)} />
}
