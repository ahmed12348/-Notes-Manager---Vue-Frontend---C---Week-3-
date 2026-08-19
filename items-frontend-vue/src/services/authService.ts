import axios from 'axios'

const API_URL = 'http://localhost:5195/api/Auth'

export default {
  login(username: string, password: string) {
    return axios.post(`${API_URL}/login`, { username, password })
  },
  register(username: string, email: string, password: string) {
    return axios.post(`${API_URL}/register`, { username, email, password })
  }
}
