import { api } from '../utils/api.js'

export async function createInterviewReport({ jobDescription, selfDescription, resumeFile }) {
  const formData = new FormData()
  formData.append('jobDescription', jobDescription)
  formData.append('selfDescription', selfDescription ?? '')

  if (resumeFile) {
    formData.append('resume', resumeFile)
  }

  const response = await api.post('/api/interview/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return response.data
}

export async function getInterviewReport(interviewId) {
  const response = await api.get(`/api/interview/report/${interviewId}`)
  return response.data
}

export async function getInterviewReports() {
  const response = await api.get('/api/interview/')
  return response.data
}

export async function downloadResumePdf(interviewId) {
  const response = await api.post(`/api/interview/resume/pdf/${interviewId}`, null, {
    responseType: 'blob',
  })
  return response.data
}
