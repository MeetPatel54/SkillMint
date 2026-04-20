import { api } from '../utils/api.js'

export async function registerUser(payload) {
  const response = await api.post('/api/auth/register', payload)
  return response.data
}

export async function loginUser(payload) {
  const response = await api.post('/api/auth/login', payload)
  return response.data
}

export async function logoutUser() {
  const response = await api.get('/api/auth/logout')
  return response.data
}

export async function getCurrentUser() {
  const response = await api.get('/api/auth/get-me')
  return response.data
}
