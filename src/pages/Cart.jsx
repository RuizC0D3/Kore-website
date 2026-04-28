import { useEffect, useState, useMemo } from 'react'
import useCartStore from '../store/cart'
import { formatPrice } from '../utils/format'
import { useNavigate } from 'react-router-dom'

const CartPage = () => {
  const { items, updateQuantity, removeItem, clearCart, checkStock } = useCartStore()
  const [stockChecked, setStockChecked] = useState(false)
  const navigate = useNavigate()

  const cartTotal = useMemo(() => items.reduce((acc, item) => acc + item.price * item.quantity, 0), [items])
  const itemCount = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items])

  useEffect(() => {
    if (items.length > 0 && !stockChecked) {
      items.forEach((item) => {
        checkStock(item.id, item.quantity)
      })
      setStockChecked(true)
    }
  }, [items, checkStock, stockChecked])

  const handleCheckout = () => {
    navigate('/checkout')
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-16">
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Tu carrito esta vacio</h2>
          <p className="text-gray-500 mb-8">Empieza a explorar nuestra coleccion</p>
          <button
            onClick={() => (window.location.href = '/')}
            className="bg-text text-white px-8 py-3 rounded-lg hover:bg-accent transition-colors"
          >
            Explorar productos
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-12">Tu Carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain p-4" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.148 21H2.852C2.421 21 2.015 20.631 2.015 20L3.922 7.858A2 2 0 015.925 7h13.05zm3 0V5a2 2 0 00-2-2H6.925a2 2 0 00-2 2v2m0 0h6" />
                    </svg>
                  </button>
                </div>
                <p className="text-gray-500 mb-3">{item.category}</p>
                <p className="text-xl font-bold mb-4">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-50 transition-colors"
                    >
                      -
                    </button>
                    <span className="font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Resumen del pedido</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({itemCount} articulos)</span>
                <span className="font-medium">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Envio</span>
                <span className="font-medium">Gratis</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Impuestos</span>
                <span className="font-medium">{formatPrice(cartTotal * 0.1)}</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold">{formatPrice(cartTotal * 1.1)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-text text-white py-4 rounded-lg font-medium hover:bg-accent transition-colors mb-4"
            >
              Proceder al pago
            </button>
            <button
              onClick={clearCart}
              className="w-full text-gray-600 hover:text-red-500 py-3 rounded-lg transition-colors"
            >
              Limpiar carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
