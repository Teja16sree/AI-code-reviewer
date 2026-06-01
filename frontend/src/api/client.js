import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const reviewCode = async (code) => {
  const response = await apiClient.post('/api/review', { code })
  return response.data
}

export const checkHealth = async () => {
  const response = await apiClient.get('/api/health')
  return response.data
}

export default apiClient
