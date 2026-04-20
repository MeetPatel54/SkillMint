import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Loader from '../components/ui/Loader.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'
import { sampleJobDescription } from '../utils/mockData.js'

export default function ResumeAnalyzerPage() {
  const navigate = useNavigate()
  const { isAnalyzing, runAnalysis } = useSkillMint()
  const fileInputRef = useRef(null)
  const [jobDescription, setJobDescription] = useState(sampleJobDescription)
  const [selfDescription, setSelfDescription] = useState('')
  const [resumeFile, setResumeFile] = useState(null)
  const [dragActive, setDragActive] = useState(false)

  const submit = async () => {
    try {
      await runAnalysis({ jobDescription, selfDescription, resumeFile })
      navigate('/match-score')
    } catch {
      // Toast handled in context.
    }
  }

  return (
    <PageShell
      eyebrow="Resume Analyzer"
      title="Upload a resume, drop in a JD, and let SkillMint do the heavy lifting."
      description="This flow now calls the live backend, creates an interview report, and transitions directly into the production dashboard experience."
      actions={
        <>
          <Button variant="ghost" onClick={() => setJobDescription(sampleJobDescription)}>
            Load sample JD
          </Button>
          <Button onClick={submit} disabled={isAnalyzing}>
            Submit for analysis
          </Button>
        </>
      }
    >
      {isAnalyzing ? (
        <Card className="p-8">
          <Loader label="Running resume analysis..." />
        </Card>
      ) : (
        <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-6">
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Resume upload</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Drag, drop, and parse</h2>
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragEnter={() => setDragActive(true)}
                onDragLeave={() => setDragActive(false)}
                onDragOver={(event) => {
                  event.preventDefault()
                  setDragActive(true)
                }}
                onDrop={(event) => {
                  event.preventDefault()
                  setDragActive(false)
                  const nextFile = event.dataTransfer.files?.[0]
                  if (nextFile) {
                    setResumeFile(nextFile)
                  }
                }}
                className={`group flex min-h-[280px] w-full flex-col items-center justify-center rounded-[2rem] border border-dashed px-6 text-center transition ${
                  dragActive
                    ? 'border-mint-400 bg-mint-50 dark:bg-mint-500/10'
                    : 'border-slate-300 bg-slate-50/70 hover:border-mint-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/70 dark:hover:bg-slate-950/80'
                }`}
              >
                <div className="flex h-18 w-18 items-center justify-center rounded-[1.8rem] bg-white shadow-lg dark:bg-slate-950">↑</div>
                <h3 className="mt-5 font-display text-xl font-semibold text-slate-950 dark:text-white">Upload your latest resume</h3>
                <p className="mt-2 max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400">
                  Drop a PDF here. The backend currently parses PDF resumes and combines that text with your JD and self-description.
                </p>
                <p className="mt-5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-mint-500 dark:text-slate-950">
                  {resumeFile ? resumeFile.name : 'Choose PDF'}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  hidden
                  onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)}
                />
              </button>

              <div className="rounded-[1.5rem] bg-slate-100/80 p-4 text-sm text-slate-600 dark:bg-slate-900/70 dark:text-slate-300">
                Upload a PDF resume or add a self-description on the right. The backend requires a job description plus at least one of those inputs.
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Job description</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Role context</h2>
                </div>
                <span className="rounded-full bg-mint-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
                  Required
                </span>
              </div>
              <textarea
                value={jobDescription}
                onChange={(event) => setJobDescription(event.target.value)}
                placeholder="Paste the full job description here..."
                className="min-h-[250px] w-full rounded-[1.8rem] border border-slate-200 bg-white/90 px-4 py-4 text-sm leading-7 text-slate-700 outline-none transition focus:border-mint-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
              />
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="self-description">
                    Self description
                  </label>
                  <span className="text-xs uppercase tracking-[0.22em] text-slate-400">Optional if PDF uploaded</span>
                </div>
                <textarea
                  id="self-description"
                  value={selfDescription}
                  onChange={(event) => setSelfDescription(event.target.value)}
                  placeholder="Summarize your experience, strengths, projects, and target role."
                  className="min-h-[140px] w-full rounded-[1.8rem] border border-slate-200 bg-white/90 px-4 py-4 text-sm leading-7 text-slate-700 outline-none transition focus:border-mint-400 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-500 dark:text-slate-400">{jobDescription.length} characters</p>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setJobDescription('')}>
                    Clear
                  </Button>
                  <Button onClick={submit}>Generate insights</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}
    </PageShell>
  )
}
