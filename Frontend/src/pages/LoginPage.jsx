import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { useSkillMint } from '../hooks/useSkillMint.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, authLoading } = useSkillMint()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const success = await login({ email, password })

    if (success) {
      navigate('/', { replace: true })
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-5xl overflow-hidden">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          <div className="surface-dark p-8 text-white sm:p-10">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              SkillMint
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight">Move from resume upload to interview readiness in one workspace.</h1>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Match score, skill gaps, prep plan, interview questions, and resume export are all connected to the live backend now.
            </p>
          </div>

          <div className="p-8 sm:p-10">
            <div className="max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Welcome back</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-slate-950 dark:text-white">Sign in to SkillMint</h2>
              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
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
                    placeholder="Enter your password"
                    required
                  />
                </div>
                <Button className="w-full" size="lg" disabled={authLoading}>
                  {authLoading ? 'Signing in...' : 'Login'}
                </Button>
              </form>
              <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
                New here?{' '}
                <Link to="/register" className="font-semibold text-mint-700 dark:text-mint-200">
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
