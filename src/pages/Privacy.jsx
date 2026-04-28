import { motion } from 'framer-motion'
import { Shield, Eye, Lock, User, Mail, Database } from 'lucide-react'

const Privacy = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-8">
          <Shield className="w-12 h-12 text-accent" />
          <h1 className="text-4xl font-bold">Política de Privacidad</h1>
        </div>
        <p className="text-gray-500 mb-8">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Información que recopilamos</h2>
            <p className="text-gray-600 mb-4">
              En KORE, valoramos tu privacidad y solo recopilamos la información necesaria para procesar tus pedidos y mejorar tu experiencia de compra.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg flex items-start gap-3">
                <User className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium">Información personal</h4>
                  <p className="text-sm text-gray-600">Nombre, dirección, teléfono</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium">Información de contacto</h4>
                  <p className="text-sm text-gray-600">Correo electrónico</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-start gap-3">
                <Database className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium">Información de pedido</h4>
                  <p className="text-sm text-gray-600">Historial de compras</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg flex items-start gap-3">
                <Lock className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium">Información de pago</h4>
                  <p className="text-sm text-gray-600">Procesada de forma segura</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Cómo utilizamos tu información</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Procesar y enviar tus pedidos
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Comunicarnos sobre el estado de tu pedido
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Enviar información sobre nuevos productos (con tu consentimiento)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Mejorar nuestros servicios y experiencia de usuario
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Prevenir fraudes y garantizar la seguridad
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Protección de datos</h2>
            <p className="text-gray-600">
              Implementamos medidas de seguridad técnicas y organizativas para proteger tu información personal contra acceso no autorizado, pérdida o destrucción. Utilizamos encriptación SSL para todas las transacciones.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Compartir información</h2>
            <p className="text-gray-600">
              No vendemos ni compartimos tu información personal con terceros, excepto cuando es necesario para:
            </p>
            <ul className="space-y-2 text-gray-600 mt-2">
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Procesar pagos (proveedores de servicios de pago)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Realizar envíos (empresas de transporte)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Cumplir con obligaciones legales
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Tus derechos</h2>
            <p className="text-gray-600 mb-4">
              Tienes derecho a:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Acceder a tu información personal
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Corregir información inexacta
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Solicitar la eliminación de tus datos
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Oponerte al procesamiento de tus datos
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">•</span>
                Retirar tu consentimiento en cualquier momento
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Cookies</h2>
            <p className="text-gray-600">
              Utilizamos cookies para mejorar tu experiencia de navegación, analizar el tráfico y personalizar el contenido. Puedes configurar tu navegador para rechazar cookies, pero algunas funcionalidades del sitio pueden no estar disponibles.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Contacto</h2>
            <p className="text-gray-600">
              Si tienes preguntas sobre esta política de privacidad, contáctanos en{' '}
              <a href="mailto:privacidad@kore.store" className="text-accent hover:underline">
                privacidad@kore.store
              </a>
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  )
}

export default Privacy
