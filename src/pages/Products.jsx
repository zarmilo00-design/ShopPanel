import { useEffect, useState } from 'react'
import { getProducts, searchProducts } from '../services/productService'
import ProductCard from '../components/ProductCard.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [term, setTerm] = useState('')

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    setLoading(true)
    setError('')
    try {
      const data = await getProducts()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = term.trim() ? await searchProducts(term.trim()) : await getProducts()
      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="sp-page-header d-flex justify-content-between align-items-end flex-wrap gap-3">
        <div>
          <p className="sp-eyebrow mb-1">Catálogo</p>
          <h1 className="h3 mb-0">Productos disponibles</h1>
        </div>
        <form className="d-flex gap-2" onSubmit={handleSearch}>
          <input
            type="text"
            className="sp-search"
            placeholder="Buscar producto..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <button type="submit" className="sp-btn-primary">Buscar</button>
        </form>
      </div>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {loading ? (
        <div className="sp-loading-page">
          <span className="sp-spinner" /> Cargando productos...
        </div>
      ) : products.length === 0 ? (
        <div className="sp-empty">No se encontraron productos con ese criterio.</div>
      ) : (
        <div className="row g-3 pb-5">
          {products.map((product) => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
