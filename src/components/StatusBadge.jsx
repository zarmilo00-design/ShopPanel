const STATUS_MAP = {
  Pendiente: 'pending',
  Confirmado: 'confirmed',
  Enviado: 'shipped',
  Cancelado: 'cancelled',
}

export default function StatusBadge({ status }) {
  const className = STATUS_MAP[status] || 'pending'
  return (
    <span className={`sp-badge ${className}`}>
      <span className="dot" />
      {status}
    </span>
  )
}
