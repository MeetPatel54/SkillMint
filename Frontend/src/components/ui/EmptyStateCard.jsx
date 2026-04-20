import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import Card from './Card.jsx'

export default function EmptyStateCard({
  title = 'No analysis yet',
  description = 'Upload a resume and job description to unlock the full SkillMint workspace.',
  actionLabel = 'Start analysis',
  actionTo = '/resume-analyzer',
}) {
  return (
    <Card className="p-8 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[1.7rem] bg-mint-50 text-2xl text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
        ✦
      </div>
      <h2 className="mt-5 font-display text-2xl font-semibold text-slate-950 dark:text-white">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
      <Button as={Link} to={actionTo} className="mt-6">
        {actionLabel}
      </Button>
    </Card>
  )
}
