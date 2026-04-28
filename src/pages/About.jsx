import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-8">Sobre Nosotros</h1>
        <div className="prose max-w-none text-gray-600 mb-12">
          <p className="text-lg mb-6">
            KORE es una plataforma de e-commerce minimalista dedicada a ofrecer productos tecnológicos
            de alta calidad con un enfoque en el diseño y la experiencia de usuario.
          </p>
          <p className="mb-6">
            Nuestra misión es simplificar la compra de tecnología proporcionando una experiencia de
            navegación limpia, productos cuidadosamente seleccionados y un servicio al cliente excepcional.
          </p>
          <p>
            Con KORE, puedes encontrar desde los últimos smartphones hasta los componentes más
            avanzados para tusetup, todo en un solo lugar y con la mejor atención posible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gray-50 p-8 rounded-xl text-center"
          >
            <h3 className="text-xl font-bold mb-4">Nuestra Misión</h3>
            <p className="text-gray-600">
              Ofrecer productos tecnológicos de calidad con un diseño minimalista y una experiencia de compra sin fricciones.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gray-50 p-8 rounded-xl text-center"
          >
            <h3 className="text-xl font-bold mb-4">Nuestros Valores</h3>
            <p className="text-gray-600">
              Calidad, transparencia y compromiso con el cliente son los pilares que definen a KORE.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 p-8 rounded-xl text-center"
          >
            <h3 className="text-xl font-bold mb-4">Visión</h3>
            <p className="text-gray-600">
              Convertirnos en la plataforma líder en e-commerce minimalista para tecnología y accesorios.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default About
