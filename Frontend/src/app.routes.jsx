import { createBrowserRouter } from 'react-router-dom'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import PublicOnlyRoute from './components/auth/PublicOnlyRoute.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import FeaturesPage from './pages/FeaturesPage.jsx'
import InterviewPrepPage from './pages/InterviewPrepPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import MatchScorePage from './pages/MatchScorePage.jsx'
import PreparationPlanPage from './pages/PreparationPlanPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage.jsx'
import ResumeEnhancerPage from './pages/ResumeEnhancerPage.jsx'
import SkillGapPage from './pages/SkillGapPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: '/register',
    element: (
      <PublicOnlyRoute>
        <RegisterPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'resume-analyzer', element: <ResumeAnalyzerPage /> },
      { path: 'match-score', element: <MatchScorePage /> },
      { path: 'skill-gap', element: <SkillGapPage /> },
      { path: 'preparation-plan', element: <PreparationPlanPage /> },
      { path: 'interview-prep', element: <InterviewPrepPage /> },
      { path: 'resume-enhancer', element: <ResumeEnhancerPage /> },
      { path: 'profile', element: <ProfilePage /> },
    ],
  },
])
