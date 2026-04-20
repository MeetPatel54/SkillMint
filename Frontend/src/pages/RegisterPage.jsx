import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register, authLoading } = useSkillMint()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const success = await register({ username, email, password })

    if (success) {
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-5xl overflow-hidden">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 sm:p-10">
            <div className="max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Create workspace</p>
              <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950 dark:text-white">Start using the live SkillMint app</h1>
              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="username">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white/90 px-4 outline-none focus:border-mint-400 dark:border-slate-800 dark:bg-slate-950/80"
                    placeholder="meetpatel"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white/90 px-4 outline-none focus:border-mint-400 dark:border-slate-800 dark:bg-slate-950/80"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="password">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white/90 px-4 outline-none focus:border-mint-400 dark:border-slate-800 dark:bg-slate-950/80"
                    placeholder="Choose a password"
                    required
                  />
                </div>
                <Button className="w-full" size="lg" disabled={authLoading}>
                  {authLoading ? 'Creating account...' : 'Register'}
                </Button>
              </form>
              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-mint-700 dark:text-mint-200">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <div className="surface-dark p-8 text-white sm:p-10">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              Premium workflow
            </span>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight">Connect your resume, your target JD, and the AI prep loop.</h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              This frontend now authenticates against the backend, creates real interview reports, lists prior analyses, and downloads the generated resume PDF.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
