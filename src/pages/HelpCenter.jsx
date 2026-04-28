import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HelpCircle, Package, CreditCard, Shield, Truck } from 'lucide-react'

const HelpCenter = () => {
  const faqs = [
    {
      question: '¿Cómo realizo un pedido?',
      answer: 'Selecciona los productos que deseas comprar, agrégalos al carrito y procede al checkout. Allí podrás ingresar tus datos de envío y pago.'
    },
    {
      question: '¿Cuáles son los métodos de pago?',
      answer: 'Aceptamos tarjetas de crédito/débito (Visa, MasterCard, American Express), transferencias bancarias y pagos contra entrega en Bogotá.'
    },
    {
      question: '¿Cuánto tiempo tarda el envío?',
      answer: 'En Bogotá, el envío es de 1-2 días hábiles. Para otras ciudades de Colombia, el tiempo estimado es de 3-5 días hábiles.'
    },
    {
      question: '¿Puedo devolver un producto?',
      answer: 'Sí, tienes 30 días calendario para devoluciones. El producto debe estar en su estado original con todos sus accesorios y empaque.'
    },
    {
      question: '¿Cómo rastreo mi pedido?',
      answer: 'Una vez despachado tu pedido, recibirás un correo con el número de guía para que puedas rastrearlo en la página de la transportadora.'
    }
  ]

  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
          <HelpCircle className="w-16 h-16 mx-auto mb-4 text-accent" />
          <h1 className="text-4xl font-bold mb-4">Centro de Ayuda</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Encuentra respuestas a las preguntas más frecuentes sobre nuestros productos y servicios
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Link to="/shipping" className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Truck className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-semibold mb-2">Envíos</h3>
            <p className="text-sm text-gray-600">Información sobre tiempos y costos de envío</p>
          </Link>
          <Link to="/terms" className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <Shield className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-semibold mb-2">Términos</h3>
            <p className="text-sm text-gray-600">Condiciones de uso y compra</p>
          </Link>
          <Link to="/privacy" className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
            <CreditCard className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-semibold mb-2">Privacidad</h3>
            <p className="text-sm text-gray-600">Cómo protegemos tus datos</p>
          </Link>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-white rounded-xl border border-gray-100"
              >
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">¿No encuentras lo que buscas?</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-text text-white px-6 py-3 rounded-lg hover:bg-accent transition-colors"
          >
            Contactar soporte
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default HelpCenter
