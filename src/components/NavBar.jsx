import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavBar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <nav className="sp-navbar">
      <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
        <NavLink to={isAuthenticated ? '/productos' : '/login'} className="brand">
          <span className="brand-mark" />
          ShopPanel
        </NavLink>

        {isAuthenticated && (
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <NavLink to="/productos" className="nav-link" end>
              Productos
            </NavLink>
            <NavLink to="/pedidos" className="nav-link">
              Mis pedidos
            </NavLink>
          </div>
        )}

        {isAuthenticated && user && (
          <div className="d-flex align-items-center gap-3">
            <div className="sp-user-chip">
              <img src={user.image} alt={user.username} />
              <span className="d-none d-sm-inline">
                {user.firstName} {user.lastName}
              </span>
            </div>
            <button className="sp-logout-btn" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
