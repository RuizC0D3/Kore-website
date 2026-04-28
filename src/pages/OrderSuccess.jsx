import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Truck, Home, ArrowRight, Download } from 'lucide-react'

const OrderSuccess = () => {
  const navigate = useNavigate()
  const [orderId, setOrderId] = useState('')

  useEffect(() => {
    // Generar un número de orden único
    setOrderId(`KORE-${Date.now().toString(36).toUpperCase()}`)
  }, [])

  const steps = [
    {
      icon: CheckCircle,
      title: 'Orden Confirmada',
      description: 'Hemos recibido tu pedido',
      completed: true,
    },
    {
      icon: Package,
      title: 'Preparando Envío',
      description: 'Empacaremos tus productos',
      completed: false,
    },
    {
      icon: Truck,
      title: 'En Camino',
      description: 'Tu pedido está en ruta',
      completed: false,
    },
    {
      icon: Home,
      title: 'Entregado',
      description: 'Disfruta tu compra',
      completed: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">¡Compra Exitosa!</h1>
            <p className="text-gray-600 text-lg mb-2">
              Gracias por tu compra. Tu orden ha sido confirmada.
            </p>
            <p className="text-gray-500">
              Número de orden: <span className="font-mono font-semibold text-text">{orderId}</span>
            </p>
          </div>

          {/* Order Steps */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
            <h2 className="text-xl font-bold mb-6">Seguimiento de tu pedido</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div
                    key={index}
                    className={`relative p-4 rounded-xl text-center transition-all ${
                      step.completed
                        ? 'bg-green-50 border-2 border-green-200'
                        : 'bg-gray-50 border-2 border-gray-100'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                        step.completed
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                    <p className="text-xs text-gray-500">{step.description}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold mb-3">Correo de confirmación</h3>
              <p className="text-gray-600 text-sm mb-4">
                Hemos enviado un correo con los detalles de tu compra. Revisa tu bandeja de entrada.
              </p>
              <button className="text-accent text-sm font-medium hover:text-accent/80 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Descargar factura
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold mb-3">Tiempo de entrega</h3>
              <p className="text-gray-600 text-sm mb-4">
                Tu pedido llegará en 2-3 días hábiles a la dirección proporcionada.
              </p>
              <div className="flex items-center gap-2 text-accent text-sm font-medium">
                <Truck className="w-4 h-4" />
                Envío gratis
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/"
              className="flex-1 bg-text text-white py-4 rounded-lg font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2"
            >
              Continuar comprando
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/help"
              className="flex-1 bg-white text-text border-2 border-gray-200 py-4 rounded-lg font-medium hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2"
            >
              Ayuda y Soporte
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default OrderSuccess
