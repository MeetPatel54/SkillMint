import { createElement } from 'react'
import { cn } from '../../utils/classNames.js'

const variants = {
  primary: 'bg-mint-500 text-white shadow-[0_18px_40px_-20px_rgba(46,204,113,0.8)] hover:bg-mint-600',
  secondary: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200',
  ghost: 'bg-white/60 text-slate-700 ring-1 ring-slate-200 hover:bg-white dark:bg-slate-900/50 dark:text-slate-100 dark:ring-slate-800 dark:hover:bg-slate-900',
  soft: 'bg-mint-50 text-mint-700 ring-1 ring-mint-100 hover:bg-mint-100 dark:bg-mint-500/10 dark:text-mint-200 dark:ring-mint-400/20 dark:hover:bg-mint-500/20',
}

export default function Button({
  as: tag = 'button',
  className,
  variant = 'primary',
  size = 'md',
  ...props
}) {
  const sizeClass =
    size === 'sm'
      ? 'h-10 px-4 text-sm'
      : size === 'lg'
        ? 'h-13 px-6 text-[15px]'
        : 'h-11 px-5 text-sm'

  return createElement(tag, {
    className: cn(
      'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-mint-400/60 disabled:pointer-events-none disabled:opacity-50',
      variants[variant],
      sizeClass,
      className,
    ),
    ...props,
  })
}
