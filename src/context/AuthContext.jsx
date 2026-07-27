import { createContext, useContext, useEffect, useState } from 'react'
import { loginRequest } from '../services/authService'

const AuthContext = createContext(null)

const STORAGE_KEY = 'shoppanel_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  // Al montar la aplicación, restaura la sesión guardada en localStorage.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const saved = JSON.parse(raw)
        setUser(saved.user)
        setToken(saved.token)
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setAuthLoading(false)
    }
  }, [])

  async function login(username, password) {
    setAuthError('')
    if (!username.trim() || !password.trim()) {
      setAuthError('Usuario y contraseña son obligatorios.')
      return false
    }

    setAuthLoading(true)
    try {
      const data = await loginRequest(username, password)
      const nextUser = {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      }
      const nextToken = data.accessToken || data.token

      setUser(nextUser)
      setToken(nextToken)
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user: nextUser, token: nextToken })
      )
      return true
    } catch (err) {
      setAuthError(err.message || 'No fue posible iniciar sesión.')
      return false
    } finally {
      setAuthLoading(false)
    }
  }

  function logout() {
    setUser(null)
    setToken(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user),
    authLoading,
    authError,
    login,
    logout,
    clearAuthError: () => setAuthError(''),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
