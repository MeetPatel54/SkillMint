import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import ProgressCircle from '../components/ui/ProgressCircle.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function MatchScorePage() {
  const { analysis } = useSkillMint()

  return (
    <PageShell
      eyebrow="Match Score"
      title={analysis ? `Your SkillMint score for ${analysis.role} sits at ${analysis.matchScore}%.` : 'Your SkillMint score will appear here.'}
      description="Instead of a single opaque number, the experience surfaces explainability, confidence, and the keywords driving the score."
      actions={
        <>
          <Button as={Link} to="/skill-gap" variant="ghost">
            Review gaps
          </Button>
          <Button as={Link} to="/preparation-plan">
            Build prep plan
          </Button>
        </>
      }
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <section className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
          <Card className="flex flex-col items-center justify-center gap-6 p-8 text-center">
            <ProgressCircle value={analysis.matchScore} />
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{analysis.confidence}</p>
              <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">{analysis.role}</h2>
              <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                The current report reflects live backend scoring from your uploaded materials and the AI-generated interview analysis.
              </p>
            </div>
          </Card>

          <div className="grid gap-5">
            <Card className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Matched signals</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Keywords driving the score</h3>
                </div>
                <span className="rounded-full bg-mint-50 px-3 py-2 text-sm font-semibold text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
                  {analysis.matchedKeywords.length} matched
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {(analysis.matchedKeywords.length ? analysis.matchedKeywords : ['Role fit', 'Candidate strengths', 'Target alignment']).map((keyword, index) => (
                  <span
                    key={keyword}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      index % 2 === 0
                        ? 'bg-mint-50 text-mint-700 dark:bg-mint-500/10 dark:text-mint-200'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Weighted rubric</p>
              <div className="mt-6 space-y-4">
                {[
                  ['Role fit', analysis.matchScore],
                  ['Preparation readiness', analysis.readinessScore],
                  ['Missing skills resolved', Math.max(35, 100 - analysis.missingSkillsCount * 14)],
                  ['Interview confidence', Math.max(45, analysis.matchScore - 8)],
                ].map(([label, value]) => (
                  <div key={label} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-slate-700 dark:text-slate-200">{label}</span>
                      <span className="text-slate-500 dark:text-slate-400">{value}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-900">
                      <div className="h-3 rounded-full bg-gradient-to-r from-mint-500 to-slate-900 dark:to-white" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>
      )}
    </PageShell>
  )
}
