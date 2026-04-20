import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function SkillGapPage() {
  const { analysis } = useSkillMint()

  return (
    <PageShell
      eyebrow="Skill Gap"
      title="Close the highest-impact gaps before you spend time polishing everything else."
      description="The missing skill view is categorized by level and impact so users know what to learn, what to frame better, and what can wait."
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <section className="grid gap-5 lg:grid-cols-3">
          {analysis.skillGaps.map((gap) => (
            <Card key={gap.skill} className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{gap.level}</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">{gap.skill}</h2>
                </div>
                <span
                  className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] ${
                    gap.impact === 'High'
                      ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  {gap.impact}
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {gap.resources.map((resource) => (
                  <div
                    key={resource}
                    className="rounded-[1.4rem] border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    {resource}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </section>
      )}
    </PageShell>
  )
}
