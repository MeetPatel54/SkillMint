import { useState } from 'react'
import Card from '../components/ui/Card.jsx'
import EmptyStateCard from '../components/ui/EmptyStateCard.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function InterviewPrepPage() {
  const { analysis } = useSkillMint()
  const [tab, setTab] = useState('technical')
  const [openIndex, setOpenIndex] = useState(0)

  const questions = analysis?.interviewPrep?.[tab] ?? []

  return (
    <PageShell
      eyebrow="Interview Prep"
      title="Practice better answers with structured technical and behavioral tabs."
      description="The accordion interaction keeps the page lightweight while still surfacing model answers and response framing tips."
    >
      {!analysis ? (
        <EmptyStateCard />
      ) : (
        <Card className="p-6">
          <div className="flex flex-wrap gap-3">
            {[
              ['technical', 'Technical Questions'],
              ['behavioral', 'Behavioral Questions'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTab(key)
                  setOpenIndex(0)
                }}
                className={`rounded-full px-4 py-3 text-sm font-semibold transition ${
                  tab === key
                    ? 'bg-slate-900 text-white dark:bg-mint-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {questions.map((item, index) => (
              <div key={item.question} className="rounded-[1.6rem] border border-slate-200/70 bg-white/70 dark:border-slate-800 dark:bg-slate-900/70">
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Question {index + 1}</p>
                    <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">{item.question}</h3>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                    {openIndex === index ? 'Open' : 'Closed'}
                  </span>
                </button>
                {openIndex === index ? (
                  <div className="border-t border-slate-200/70 px-5 py-5 dark:border-slate-800">
                    <div className="grid gap-4 lg:grid-cols-2">
                      <div className="rounded-[1.4rem] bg-mint-50 p-4 dark:bg-mint-500/10">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mint-700 dark:text-mint-200">Model answer</p>
                        <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-200">{item.answer}</p>
                      </div>
                      <div className="rounded-[1.4rem] bg-slate-100 p-4 dark:bg-slate-950/80">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Interviewer intention</p>
                        <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-200">{item.intention}</p>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
      )}
    </PageShell>
  )
}
