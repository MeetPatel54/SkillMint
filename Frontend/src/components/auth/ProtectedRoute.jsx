import { Navigate } from 'react-router-dom'
import Card from '../ui/Card.jsx'
import Loader from '../ui/Loader.jsx'
import { useSkillMint } from '../../hooks/useSkillMint.js'

export default function ProtectedRoute({ children }) {
  const { user, authLoading } = useSkillMint()

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <Card className="w-full max-w-lg p-8">
          <Loader label="Loading your SkillMint workspace..." />
        </Card>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}
