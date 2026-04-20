import { useNavigate, useOutletContext } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import PageShell from '../components/ui/PageShell.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, history, selectReport } = useSkillMint()
  const { requestLogout } = useOutletContext()

  return (
    <PageShell
      eyebrow="Profile"
      title="Keep account details and resume history in one clean profile hub."
      description="This page rounds out the product experience with a believable account center and quick access to recent uploads."
      actions={<Button variant="ghost" onClick={requestLogout}>Logout</Button>}
    >
      <section className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-18 w-18 items-center justify-center rounded-[1.8rem] bg-slate-900 text-2xl font-semibold text-white dark:bg-mint-500 dark:text-slate-950">
              {user.initials}
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">{user.name}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {[
              ['Email', user.email],
              ['Plan', user.plan],
              ['Workspace', 'Career Command'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[1.4rem] bg-slate-100/80 px-4 py-4 dark:bg-slate-900/80">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Resume history</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950 dark:text-white">Uploaded and analyzed roles</h2>
          <div className="mt-6 space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex cursor-pointer flex-col justify-between gap-4 rounded-[1.5rem] border border-slate-200/70 bg-white/70 px-4 py-4 dark:border-slate-800 dark:bg-slate-900/70 md:flex-row md:items-center"
                onClick={async () => {
                  await selectReport(item.id)
                  navigate('/match-score')
                }}
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.role}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.company}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{item.createdAt}</span>
                  <span className="rounded-full bg-mint-50 px-3 py-1.5 text-sm font-semibold text-mint-700 dark:bg-mint-500/10 dark:text-mint-200">
                    {item.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageShell>
  )
}
