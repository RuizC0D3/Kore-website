import { motion } from 'framer-motion'
import { Truck, Package, Clock, MapPin, ArrowRightLeft, ShieldCheck } from 'lucide-react'

const Shipping = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Envíos y Devoluciones</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <Truck className="w-6 h-6 text-accent" />
              Política de Envíos
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Cobertura</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Enviamos a todo el territorio colombiano. En Bogotá contamos con servicio de entrega express el mismo día para pedidos realizados antes de las 2:00 PM.
                </p>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Tiempos de entrega</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><strong>Bogotá:</strong> 1-2 días hábiles</li>
                  <li><strong>Medellín, Cali, Barranquilla:</strong> 2-3 días hábiles</li>
                  <li><strong>Otras ciudades:</strong> 3-5 días hábiles</li>
                </ul>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Costos de envío</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><strong>Bogotá:</strong> Gratis para pedidos superiores a $100 USD</li>
                  <li><strong>Otras ciudades:</strong> Gratis para pedidos superiores a $150 USD</li>
                  <li><strong>Envío express:</strong> $10 USD adicionales</li>
                </ul>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Seguimiento</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Una vez despachado tu pedido, recibirás un correo con el número de guía para rastrear tu paquete en tiempo real.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <ArrowRightLeft className="w-6 h-6 text-accent" />
              Política de Devoluciones
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Plazo de devolución</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Tienes 30 días calendario desde la fecha de recepción para solicitar una devolución. El producto debe estar sin usar, en su empaque original y con todos los accesorios.
                </p>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Package className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Condiciones</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Producto en perfecto estado</li>
                  <li>• Empaque original intacto</li>
                  <li>• Todos los accesorios incluidos</li>
                  <li>• Factura o comprobante de compra</li>
                </ul>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <ArrowRightLeft className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Proceso</h3>
                </div>
                <ol className="space-y-2 text-sm text-gray-600 list-decimal list-inside">
                  <li>Contacta a nuestro servicio al cliente</li>
                  <li>Recibirás instrucciones de envío</li>
                  <li>Una vez recibido, verificamos el producto</li>
                  <li>Procesamos reembolso en 5-7 días hábiles</li>
                </ol>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Garantía</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Todos nuestros productos cuentan con garantía del fabricante. En caso de defectos de fábrica, cubrimos los costos de envío de devolución.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-accent/10 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">¿Necesitas ayuda con un envío o devolución?</h2>
          <p className="text-gray-600 mb-4">
            Nuestro equipo de atención al cliente está disponible para ayudarte
          </p>
          <a
            href="mailto:envios@kore.store"
            className="inline-flex items-center gap-2 bg-text text-white px-6 py-3 rounded-lg hover:bg-accent transition-colors"
          >
            Contactar soporte de envíos
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default Shipping
