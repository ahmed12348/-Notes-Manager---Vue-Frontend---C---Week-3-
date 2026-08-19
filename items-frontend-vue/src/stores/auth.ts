import { reactive } from 'vue'

interface AuthState {
  token: string | null
  username: string | null
  email: string | null
}

const state: AuthState = reactive({
  token: localStorage.getItem('token'),
  username: localStorage.getItem('username'),
  email: localStorage.getItem('email')
})

export function useAuth() {
  function login(token: string, username: string, email: string) {
    state.token = token
    state.username = username
    state.email = email
    localStorage.setItem('token', token)
    localStorage.setItem('username', username)
    localStorage.setItem('email', email)
  }

  function logout() {
    state.token = null
    state.username = null
    state.email = null
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('email')
  }

  return {
    state,
    login,
    logout,
    get isLoggedIn() {
      return !!state.token
    }
  }
}
