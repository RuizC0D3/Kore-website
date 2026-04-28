import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import useCartStore from '../store/cart'
import { formatPrice } from '../utils/format'

const CartDrawer = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, checkStock } = useCartStore()
  const [stockChecked, setStockChecked] = useState(false)
  const navigate = useNavigate()

  const itemCount = useMemo(() => items.reduce((acc, item) => acc + item.quantity, 0), [items])
  const cartTotal = useMemo(() => items.reduce((acc, item) => acc + item.price * item.quantity, 0), [items])

  useEffect(() => {
    if (isOpen && items.length > 0 && !stockChecked) {
      items.forEach((item) => {
        checkStock(item.id, item.quantity)
      })
      setStockChecked(true)
    }
  }, [isOpen, items, checkStock, stockChecked])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  if (!isOpen) return null

  return (
    <>
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
      />
      <div
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold">Tu Carrito ({itemCount})</h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-gray-500">Tu carrito esta vacio</p>
              <button
                onClick={closeCart}
                className="mt-4 text-accent hover:text-accent/80 transition-colors"
              >
                Continuar comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-24 h-24 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-medium text-sm">{item.title}</h3>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.148 21H2.852C2.421 21 2.015 20.631 2.015 20L3.922 7.858A2 2 0 015.925 7h13.05zm3 0V5a2 2 0 00-2-2H6.925a2 2 0 00-2 2v2m0 0h6" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{formatPrice(item.price)}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium min-w-[1.5rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600">Envio</span>
              <span className="font-medium">Gratis</span>
            </div>
            <div className="flex justify-between items-center mb-6 py-4 border-t border-gray-200">
              <span className="text-lg font-bold">Total</span>
              <span className="text-lg font-bold">{formatPrice(cartTotal)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-text text-white py-4 rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Proceder al pago
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default CartDrawer
