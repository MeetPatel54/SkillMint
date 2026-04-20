import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import ProgressCircle from '../components/ui/ProgressCircle.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

const stats = (analysis) => [
  { label: 'Last Match Score', value: `${analysis.matchScore}%`, tone: 'bg-mint-50 text-mint-700 dark:bg-mint-500/10 dark:text-mint-200' },
  { label: 'Skills Missing', value: `${analysis.missingSkillsCount}`, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-200' },
  { label: 'Readiness Score', value: `${analysis.readinessScore}%`, tone: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
]

export default function DashboardPage() {
  const { analysis, history, user, selectReport } = useSkillMint()

  return (
    <PageShell
      eyebrow="Dashboard"
      title={`Welcome back, ${user.name.split(' ')[0]}. Your next interview loop looks winnable.`}
      description="Track job fit, missing skills, prep momentum, and resume improvements from one clean operating dashboard."
      actions={
        <>
          <Button as={Link} to="/resume-analyzer">
            Upload Resume
          </Button>
          <Button as={Link} to="/match-score" variant="ghost">
            Start Analysis
          </Button>
        </>
      }
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <>
          <section className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
            <div className="grid gap-5 md:grid-cols-3">
              {stats(analysis).map((stat) => (
                <Card key={stat.label} className="p-5">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${stat.tone}`}>{stat.label}</span>
                  <p className="mt-5 font-display text-4xl font-semibold text-slate-950 dark:text-white">{stat.value}</p>
                </Card>
              ))}
              <Card className="p-6 md:col-span-3">
                <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                  <div className="max-w-xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Current target</p>
                    <h2 className="mt-3 font-display text-3xl font-semibold text-slate-950 dark:text-white">{analysis.role}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      SkillMint found the strongest role fit in your existing experience and the clearest upside in the missing skill areas highlighted below.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(analysis.matchedKeywords.length ? analysis.matchedKeywords : ['Live analysis', 'Resume parsing', 'Interview prep']).map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full bg-mint-50 px-3 py-2 text-sm font-medium text-mint-700 dark:bg-mint-500/10 dark:text-mint-200"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            <Card className="flex flex-col items-center justify-between gap-6 p-6">
              <div className="w-full space-y-2 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Readiness overview</p>
                <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">Interview health</h2>
              </div>
              <ProgressCircle value={analysis.matchScore} />
              <div className="grid w-full gap-3">
                <div className="rounded-[1.4rem] bg-slate-100/90 px-4 py-3 dark:bg-slate-900/80">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Confidence</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{analysis.confidence}</p>
                </div>
                <div className="rounded-[1.4rem] bg-slate-100/90 px-4 py-3 dark:bg-slate-900/80">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Last updated</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{analysis.lastUpdated}</p>
                </div>
              </div>
            </Card>
          </section>

          <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Momentum</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">5-day prep plan</h3>
                </div>
                <Button as={Link} to="/preparation-plan" variant="soft" size="sm">
                  Open plan
                </Button>
              </div>
              <div className="mt-6 space-y-3">
                {analysis.preparationPlan.slice(0, 3).map((item) => (
                  <div key={item.day} className="rounded-[1.4rem] border border-slate-200/70 bg-white/70 p-4 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint-700 dark:text-mint-200">Day {item.day}</p>
                        <h4 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{item.title || item.focus}</h4>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                        {item.tasks.length} tasks
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.focus}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Recent analyses</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Application history</h3>
                </div>
                <Button as={Link} to="/profile" variant="ghost" size="sm">
                  View profile
                </Button>
              </div>
              <div className="mt-6 overflow-hidden rounded-[1.6rem] border border-slate-200/70 dark:border-slate-800">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="grid cursor-pointer grid-cols-[1.2fr_0.8fr_auto] items-center gap-3 border-b border-slate-200/70 px-4 py-4 text-sm last:border-b-0 dark:border-slate-800"
                    onClick={() => {
                      selectReport(item.id)
                    }}
                  >
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.role}</p>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">{item.company}</p>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400">{item.createdAt}</p>
                    <span className="rounded-full bg-mint-50 px-3 py-1 text-sm font-semibold text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
                      {item.score}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </>
      )}
    </PageShell>
  )
}
