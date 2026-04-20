import { cn } from '../../utils/classNames.js'

export default function Card({ className, children }) {
  return <div className={cn('glass-panel rounded-[1.75rem]', className)}>{children}</div>
}
