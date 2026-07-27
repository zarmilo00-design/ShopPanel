import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <p className="sp-eyebrow">Error 404</p>
      <h1 className="display-6 display-font">Esta ruta no existe</h1>
      <p className="text-muted">La página que buscas no está disponible en ShopPanel.</p>
      <Link to="/productos" className="sp-btn-primary d-inline-block mt-3">
        Volver al panel
      </Link>
    </div>
  )
}
