import { createContext, useContext, useEffect, useState } from 'react'

const OrdersContext = createContext(null)

const STORAGE_KEY = 'shoppanel_orders'

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setOrders(JSON.parse(raw))
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  function persist(nextOrders) {
    setOrders(nextOrders)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextOrders))
  }

  function addOrder(product) {
    const newOrder = {
      orderId: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.title,
      image: product.thumbnail || product.images?.[0],
      price: product.price,
      status: 'Pendiente',
      createdAt: new Date().toISOString(),
    }
    persist([newOrder, ...orders])
    return newOrder
  }

  function updateOrderStatus(orderId, status) {
    const next = orders.map((o) => (o.orderId === orderId ? { ...o, status } : o))
    persist(next)
  }

  function removeOrder(orderId) {
    persist(orders.filter((o) => o.orderId !== orderId))
  }

  const value = { orders, addOrder, updateOrderStatus, removeOrder }

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders debe usarse dentro de OrdersProvider')
  return ctx
}
