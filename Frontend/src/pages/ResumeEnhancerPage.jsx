import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function ResumeEnhancerPage() {
  const { analysis, downloadEnhancedResume } = useSkillMint()

  return (
    <PageShell
      eyebrow="Resume Enhancer"
      title="Show users how the resume is being improved, then let them export the final PDF."
      description="The page combines a source preview with enhancement guidance from the report and connects the download button to the backend PDF generator."
      actions={<Button onClick={downloadEnhancedResume}>Download Resume</Button>}
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <section className="grid gap-5 xl:grid-cols-2">
          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Before</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Source resume or profile</h2>
            <div className="mt-6 space-y-3">
              {analysis.resumeBefore.map((line) => (
                <div key={line} className="rounded-[1.4rem] bg-slate-100/90 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
                  {line}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-mint-700 dark:text-mint-200">After</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">AI enhancement preview</h2>
            <div className="mt-6 space-y-3">
              {analysis.resumeAfter.map((line) => (
                <div key={line} className="rounded-[1.4rem] bg-mint-50/80 p-4 text-sm leading-7 text-slate-700 dark:bg-mint-500/10 dark:text-slate-100">
                  {line}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {analysis.addedSkills.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                  + {skill}
                </span>
              ))}
            </div>
          </Card>
        </section>
      )}
    </PageShell>
  )
}
