import { useOrders } from '../context/OrdersContext.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const STATUS_OPTIONS = ['Pendiente', 'Confirmado', 'Enviado', 'Cancelado']

export default function Orders() {
  const { orders, updateOrderStatus, removeOrder } = useOrders()

  return (
    <div className="container py-4">
      <p className="sp-eyebrow mb-1">Seguimiento</p>
      <h1 className="h3 mb-4">Mis pedidos</h1>

      {orders.length === 0 ? (
        <div className="sp-empty">
          Aún no tienes pedidos registrados. Explora el catálogo y registra tu primer pedido.
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {orders.map((order) => (
            <div className="sp-order-row" key={order.orderId}>
              <img src={order.image} alt={order.name} />
              <div className="flex-grow-1">
                <div className="fw-semibold">{order.name}</div>
                <div className="text-muted small">${order.price}</div>
              </div>
              <StatusBadge status={order.status} />
              <select
                className="form-select form-select-sm"
                style={{ width: 150 }}
                value={order.status}
                onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeOrder(order.orderId)}
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
