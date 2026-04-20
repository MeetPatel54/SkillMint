import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function PreparationPlanPage() {
  const { analysis } = useSkillMint()
  const [openDay, setOpenDay] = useState(1)

  return (
    <PageShell
      eyebrow="Preparation Plan"
      title="A focused 5-day timeline keeps preparation from turning into noise."
      description="Each day is expandable and checklist-friendly, making the interface feel closer to a real SaaS workflow than a static report."
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <div className="space-y-4">
          {analysis.preparationPlan.map((day) => (
            <Card key={day.day} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenDay(openDay === day.day ? 0 : day.day)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mint-700 dark:text-mint-200">Day {day.day}</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">{day.title || `Day ${day.day}`}</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{day.focus}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                  {openDay === day.day ? 'Hide' : 'Expand'}
                </span>
              </button>
              {openDay === day.day ? (
                <div className="border-t border-slate-200/70 px-6 py-5 dark:border-slate-800">
                  <div className="grid gap-3 md:grid-cols-2">
                    {day.tasks.map((task) => (
                      <label
                        key={task}
                        className="flex items-start gap-3 rounded-[1.4rem] border border-slate-200/70 bg-white/70 px-4 py-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                      >
                        <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-mint-500 focus:ring-mint-400" />
                        <span>{task}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      )}
    </PageShell>
  )
}
