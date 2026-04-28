import { motion } from 'framer-motion'

const Terms = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Términos de Servicio</h1>
        <p className="text-gray-500 mb-8">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>

        <div className="prose max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Aceptación de los términos</h2>
              <p className="text-gray-600">
                Al acceder y utilizar el sitio web de KORE, aceptas estar sujeto a estos términos de servicio y a todas las leyes y regulaciones aplicables. Si no estás de acuerdo con alguno de estos términos, no debes utilizar este sitio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Uso del sitio</h2>
              <p className="text-gray-600">
                Te comprometes a utilizar este sitio web únicamente para fines legales y de acuerdo con estos términos. No puedes utilizar el sitio de ninguna manera que pueda dañar, deshabilitar, sobrecargar o perjudicar el funcionamiento del sitio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Productos y precios</h2>
              <p className="text-gray-600">
                Nos reservamos el derecho de modificar los precios de nuestros productos en cualquier momento sin previo aviso. Los precios están expresados en dólares estadounidenses (USD) e incluyen los impuestos aplicables.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Pedidos y pagos</h2>
              <p className="text-gray-600">
                Al realizar un pedido, aceptas pagar el precio indicado en el momento de la compra. Nos reservamos el derecho de rechazar cualquier pedido por cualquier motivo, incluyendo la indisponibilidad de productos o errores en el precio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Propiedad intelectual</h2>
              <p className="text-gray-600">
                Todo el contenido de este sitio, incluyendo texto, gráficos, logotipos e imágenes, es propiedad de KORE y está protegido por las leyes de propiedad intelectual. No puedes utilizar este contenido sin nuestro permiso previo por escrito.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Limitación de responsabilidad</h2>
              <p className="text-gray-600">
                KORE no será responsable por ningún daño directo, indirecto, incidental, especial o consecuente que resulte del uso o la imposibilidad de usar este sitio web o nuestros productos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Modificaciones</h2>
              <p className="text-gray-600">
                Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Ley aplicable</h2>
              <p className="text-gray-600">
                Estos términos se regirán e interpretarán de acuerdo con las leyes de Colombia, sin tener en cuenta sus disposiciones sobre conflicto de leyes.
              </p>
            </section>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            Para cualquier pregunta sobre estos términos, por favor contáctanos en{' '}
            <a href="mailto:hola@kore.store" className="text-accent hover:underline">
              hola@kore.store
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Terms
