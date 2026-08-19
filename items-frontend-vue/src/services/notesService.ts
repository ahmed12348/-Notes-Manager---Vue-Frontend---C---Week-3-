import axios from 'axios'

const API_URL = 'http://localhost:5195/api/Notes'

const api = axios.create({
  baseURL: API_URL
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      localStorage.removeItem('email')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default {
  getAll() {
    return api.get('')
  },
  getById(id: number) {
    return api.get(`/${id}`)
  },
  create(note: { title: string; content: string }) {
    return api.post('', note)
  },
  update(id: number, note: { title: string; content: string }) {
    return api.put(`/${id}`, note)
  },
  delete(id: number) {
    return api.delete(`/${id}`)
  }
}
