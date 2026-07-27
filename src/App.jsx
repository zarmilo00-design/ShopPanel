import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { OrdersProvider } from './context/OrdersContext.jsx'

import Login from './pages/Login.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Orders from './pages/Orders.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <OrdersProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/productos" replace />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/productos"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/productos/:id"
          element={
            <ProtectedRoute>
              <ProductDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pedidos"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </OrdersProvider>
  )
}
