import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { CheckCircle, XCircle, Loader2, CreditCard, Mail, User, MapPin, Globe, Building } from 'lucide-react'
import useCartStore from '../store/cart'
import { apiService } from '../services/api'
import { formatPrice } from '../utils/format'

const Checkout = () => {
  const navigate = useNavigate()
  const { items, clearCart } = useCartStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    country: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  })
  const [errors, setErrors] = useState({})
  const [isProcessing, setIsProcessing] = useState(false)

  const cartTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0)

  const handlePurchase = async () => {
    try {
      const result = await apiService.processCheckout(items)
      if (result.success) {
        return true
      } else {
        toast.error('Error en la compra', {
          description: result.error,
          icon: <XCircle className="w-5 h-5 text-red-500" />,
        })
        return false
      }
    } catch (err) {
      toast.error('Error', {
        description: 'Hubo un problema al procesar tu compra',
        icon: <XCircle className="w-5 h-5 text-red-500" />,
      })
      return false
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    if (!formData.address.trim()) {
      newErrors.address = 'La dirección es requerida'
    }

    if (!formData.city.trim()) {
      newErrors.city = 'La ciudad es requerida'
    }

    if (!formData.country.trim()) {
      newErrors.country = 'El país es requerido'
    }

    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = 'El número de tarjeta es requerido'
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Número de tarjeta inválido'
    }

    if (!formData.expiry.trim()) {
      newErrors.expiry = 'La fecha de expiración es requerida'
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'Formato MM/YY'
    }

    if (!formData.cvc.trim()) {
      newErrors.cvc = 'El CVC es requerido'
    } else if (!/^\d{3,4}$/.test(formData.cvc)) {
      newErrors.cvc = 'CVC inválido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Por favor corrige los errores en el formulario')
      const firstError = document.querySelector('[data-error="true"]')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setIsProcessing(true)

    // Verificar stock antes de procesar
    for (const item of items) {
      const product = await apiService.getProductById(item.id)
      if (!product || product.stock < item.quantity) {
        toast.error('Stock insuficiente', {
          description: `El producto "${item.title}" ya no tiene suficientes unidades`,
          icon: <XCircle className="w-5 h-5 text-red-500" />,
        })
        setIsProcessing(false)
        return
      }
    }

    // Simular procesamiento (2 segundos)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Procesar la compra y actualizar stock
    const purchaseSuccess = await handlePurchase()

    setIsProcessing(false)

    if (purchaseSuccess) {
      clearCart()
      toast.success('¡Compra exitosa!', {
        description: 'Tu pedido ha sido confirmado',
        icon: <CheckCircle className="w-5 h-5 text-green-500" />,
      })
      navigate('/order-success')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-6">Agrega productos antes de proceder al pago</p>
          <button
            onClick={() => navigate('/')}
            className="bg-text text-white px-8 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
          >
            Explorar productos
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Detalles de facturación</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" />
              Nombre completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              data-error={!!errors.name}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors ${
                errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Correo electrónico
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              data-error={!!errors.email}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors ${
                errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Dirección de envío
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              data-error={!!errors.address}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors ${
                errors.address ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Building className="w-4 h-4" />
                Ciudad
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                data-error={!!errors.city}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors ${
                  errors.city ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Globe className="w-4 h-4" />
                País
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                data-error={!!errors.country}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors ${
                  errors.country ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
            </div>
          </div>

          <h3 className="text-xl font-bold mb-4 mt-8 flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Información de pago
          </h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Número de tarjeta</label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 16)
                const formatted = value.replace(/(\d{4})/g, '$1 ').trim()
                setFormData({ ...formData, cardNumber: formatted })
              }}
              data-error={!!errors.cardNumber}
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors font-mono ${
                errors.cardNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de expiración</label>
              <input
                type="text"
                name="expiry"
                value={formData.expiry}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, '')
                  if (value.length >= 2) {
                    value = value.slice(0, 2) + '/' + value.slice(2, 4)
                  }
                  setFormData({ ...formData, expiry: value })
                }}
                data-error={!!errors.expiry}
                placeholder="MM/YY"
                maxLength={5}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors font-mono ${
                  errors.expiry ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
              <input
                type="text"
                name="cvc"
                value={formData.cvc}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 4)
                  setFormData({ ...formData, cvc: value })
                }}
                data-error={!!errors.cvc}
                placeholder="123"
                maxLength={4}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent outline-none transition-colors font-mono ${
                  errors.cvc ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              />
              {errors.cvc && <p className="text-red-500 text-xs mt-1">{errors.cvc}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-text text-white py-4 rounded-lg font-medium hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-8 flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Procesando...
              </>
            ) : (
              `Pagar ${formatPrice(cartTotal)}`
            )}
          </button>
        </form>

        <div>
          <h2 className="text-2xl font-bold mb-6">Resumen del pedido</h2>
          <div className="bg-gray-50 p-6 rounded-xl mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                <div className="w-16 h-16 bg-white rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain p-2" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                  <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Envío</span>
              <span className="font-medium">Gratis</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Impuestos</span>
              <span className="font-medium">{formatPrice(cartTotal * 0.1)}</span>
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-200">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-bold">{formatPrice(cartTotal * 1.1)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
