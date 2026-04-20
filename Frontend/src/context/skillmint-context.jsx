import { useEffect, useState } from 'react'
import { SkillMintContext } from './skillmint-context-instance.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { getCurrentUser, loginUser, logoutUser, registerUser } from '../services/auth.js'
import { createInterviewReport, downloadResumePdf, getInterviewReport, getInterviewReports } from '../services/interview.js'
import { getErrorMessage } from '../utils/api.js'
import { normalizeHistoryItem, normalizeReport, normalizeUser } from '../utils/report-transformers.js'

export function SkillMintProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('skillmint-theme', 'light')
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage('skillmint-sidebar', false)
  const [analysis, setAnalysis] = useState(null)
  const [history, setHistory] = useState([])
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    if (!toasts.length) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(1))
    }, 3200)

    return () => window.clearTimeout(timer)
  }, [toasts])

  const addToast = (toast) => {
    setToasts((current) => [...current, { id: Date.now(), tone: 'default', ...toast }])
  }

  const hydrateReports = async () => {
    const response = await getInterviewReports()
    const normalizedHistory = (response.interviewReports ?? []).map(normalizeHistoryItem)
    setHistory(normalizedHistory)

    if (response.interviewReports?.length) {
      const latestReportId = response.interviewReports[0]._id
      const latestReportResponse = await getInterviewReport(latestReportId)
      setAnalysis(normalizeReport(latestReportResponse.interviewReport))
    } else {
      setAnalysis(null)
    }
  }

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const response = await getCurrentUser()
        setUser(normalizeUser(response.user))
        await hydrateReports()
      } catch {
        setUser(null)
        setHistory([])
        setAnalysis(null)
      } finally {
        setAuthLoading(false)
      }
    }

    bootstrap()
  }, [])

  const login = async (credentials) => {
    setAuthLoading(true)

    try {
      const response = await loginUser(credentials)
      setUser(normalizeUser(response.user))
      await hydrateReports()
      addToast({
        title: 'Welcome back',
        description: 'Your SkillMint workspace is ready.',
      })
      return true
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Login failed',
        description: getErrorMessage(error, 'Could not sign you in.'),
      })
      return false
    } finally {
      setAuthLoading(false)
    }
  }

  const register = async (payload) => {
    setAuthLoading(true)

    try {
      const response = await registerUser(payload)
      setUser(normalizeUser(response.user))
      setHistory([])
      setAnalysis(null)
      addToast({
        title: 'Account created',
        description: 'Your workspace is ready for the first analysis.',
      })
      return true
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Registration failed',
        description: getErrorMessage(error, 'Could not create your account.'),
      })
      return false
    } finally {
      setAuthLoading(false)
    }
  }

  const runAnalysis = async ({ jobDescription, selfDescription, resumeFile }) => {
    if (!jobDescription.trim()) {
      addToast({
        tone: 'error',
        title: 'Job description required',
        description: 'Paste a job description before starting analysis.',
      })
      throw new Error('Job description required')
    }

    setIsAnalyzing(true)

    try {
      const response = await createInterviewReport({ jobDescription, selfDescription, resumeFile })
      const nextAnalysis = normalizeReport(response.interviewReport)
      setAnalysis(nextAnalysis)
      await hydrateReports()
      addToast({
        title: 'Analysis ready',
        description: `Fresh insights for ${nextAnalysis.role} are ready to review.`,
      })
      return nextAnalysis
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Analysis failed',
        description: getErrorMessage(error, 'The report could not be generated.'),
      })
      throw error
    } finally {
      setIsAnalyzing(false)
    }
  }

  const selectReport = async (reportId) => {
    try {
      const response = await getInterviewReport(reportId)
      const nextAnalysis = normalizeReport(response.interviewReport)
      setAnalysis(nextAnalysis)
      return nextAnalysis
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Could not open report',
        description: getErrorMessage(error, 'The selected report could not be loaded.'),
      })
      throw error
    }
  }

  const refreshReports = async () => {
    try {
      await hydrateReports()
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Could not refresh reports',
        description: getErrorMessage(error, 'Please try again in a moment.'),
      })
    }
  }

  const downloadEnhancedResume = async () => {
    if (!analysis?.id) {
      addToast({
        tone: 'error',
        title: 'No report selected',
        description: 'Generate or open a report before downloading the resume PDF.',
      })
      return
    }

    try {
      const pdfBlob = await downloadResumePdf(analysis.id)
      const url = window.URL.createObjectURL(new Blob([pdfBlob], { type: 'application/pdf' }))
      const link = document.createElement('a')
      link.href = url
      link.download = `skillmint-resume-${analysis.id}.pdf`
      link.click()
      window.URL.revokeObjectURL(url)
      addToast({
        title: 'Resume exported',
        description: 'Your AI-enhanced resume PDF is downloading now.',
      })
    } catch (error) {
      addToast({
        tone: 'error',
        title: 'Download failed',
        description: getErrorMessage(error, 'The resume PDF could not be generated.'),
      })
    }
  }

  const logout = async () => {
    try {
      await logoutUser()
    } catch {
      // Clear local state even if the request fails.
    }

    setUser(null)
    setHistory([])
    setAnalysis(null)
    setMobileSidebarOpen(false)
    setProfileMenuOpen(false)
    addToast({
      title: 'Signed out',
      description: 'Your session has been closed.',
    })
  }

  const value = {
    analysis,
    history,
    user,
    theme,
    authLoading,
    sidebarCollapsed,
    mobileSidebarOpen,
    profileMenuOpen,
    isAnalyzing,
    toasts,
    setTheme,
    setSidebarCollapsed,
    setMobileSidebarOpen,
    setProfileMenuOpen,
    setUser,
    addToast,
    login,
    register,
    runAnalysis,
    selectReport,
    refreshReports,
    downloadEnhancedResume,
    logout,
  }

  return <SkillMintContext.Provider value={value}>{children}</SkillMintContext.Provider>
}
