import { useState } from 'react'
import { useLocation, useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function Login() {
  const { login, isAuthenticated, authError, clearAuthError } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || '/productos'
    return <Navigate to={redirectTo} replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    clearAuthError()
    setSubmitting(true)
    const ok = await login(username, password)
    setSubmitting(false)
    if (ok) navigate('/productos', { replace: true })
  }

  return (
    <div className="sp-login-wrap">
      <div className="sp-login-card">
        <p className="sp-eyebrow mb-1">Acceso</p>
        <h1 className="h4 mb-3">Inicia sesión en ShopPanel</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="username" className="form-label sp-hint">Usuario</label>
            <input
              id="username"
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label sp-hint">Contraseña</label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <ErrorMessage>{authError}</ErrorMessage>

          <button type="submit" className="sp-btn-primary w-100 mt-3" disabled={submitting}>
            {submitting ? (
              <>
                <span className="sp-spinner me-2" style={{ borderTopColor: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} />
                Ingresando...
              </>
            ) : (
              'Ingresar'
            )}
          </button>
        </form>

        <p className="sp-hint mt-3 mb-0">
          Usa credenciales de prueba de DummyJSON, por ejemplo <strong>emilys</strong> / <strong>emilyspass</strong>.
        </p>
      </div>
    </div>
  )
}
