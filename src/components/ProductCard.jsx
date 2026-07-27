import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="sp-card">
      <div className="sp-card-img-wrap">
        <span className="sp-price-tag">${product.price}</span>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="sp-card-body">
        <h3 className="sp-card-title">{product.title}</h3>
        <p className="sp-card-desc">{product.description}</p>
        <div className="sp-card-cta">
          <Link to={`/productos/${product.id}`} className="sp-btn-primary d-inline-block text-decoration-none">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  )
}
