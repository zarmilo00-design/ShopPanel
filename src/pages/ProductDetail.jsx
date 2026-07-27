import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getProductById } from '../services/productService'
import { useOrders } from '../context/OrdersContext.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addOrder } = useOrders()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    setConfirmation('')

    getProductById(id)
      .then((data) => { if (active) setProduct(data) })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [id])

  function handleAddOrder() {
    addOrder(product)
    setConfirmation('Producto registrado como pedido pendiente.')
  }

  if (loading) {
    return (
      <div className="container">
        <div className="sp-loading-page"><span className="sp-spinner" /> Cargando producto...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-4">
        <ErrorMessage>{error}</ErrorMessage>
        <button className="sp-btn-primary mt-3" onClick={() => navigate('/productos')}>
          Volver al catálogo
        </button>
      </div>
    )
  }

  if (!product) return null

  return (
    <div className="container py-4">
      <Link to="/productos" className="sp-hint">&larr; Volver al catálogo</Link>

      <div className="row g-4 mt-1">
        <div className="col-md-5">
          <div className="sp-detail-img">
            <img src={product.thumbnail} alt={product.title} />
          </div>
        </div>
        <div className="col-md-7">
          <p className="sp-eyebrow mb-1">{product.category}</p>
          <h1 className="h3">{product.title}</h1>
          <p className="text-muted">{product.description}</p>
          <p className="h4 display-font my-3">${product.price}</p>

          {confirmation && (
            <div className="sp-alert-error" style={{ background: '#DFF3E6', color: '#276749', borderColor: 'rgba(39,103,73,0.2)' }}>
              {confirmation}
            </div>
          )}

          <div className="d-flex gap-2 mt-3">
            <button className="sp-btn-primary" onClick={handleAddOrder}>
              Registrar pedido
            </button>
            <button className="btn btn-outline-secondary" onClick={() => navigate('/pedidos')}>
              Ver mis pedidos
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
