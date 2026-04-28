import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Cpu, Zap, Monitor, Smartphone } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import Skeleton, { ProductCardSkeleton, CategorySkeleton } from '../components/Skeleton'
import useProductStore from '../store/products'
import useCategoryStore from '../store/categories'

const categoryIcons = {
  1: Cpu,
  2: Zap,
  3: Monitor,
  4: Smartphone,
}

const categorySlugs = {
  1: 'procesadores',
  2: 'tarjetas-graficas',
  3: 'consolas',
  4: 'celulares',
}

const Home = () => {
  const { products, loading, error, loadProducts, setFilters } = useProductStore()
  const { categories, loadCategories } = useCategoryStore()
  const navigate = useNavigate()

  useEffect(() => {
    loadProducts()
    loadCategories()
  }, [loadProducts, loadCategories])

  const handleCategoryClick = (categoryId) => {
    setFilters({ category: categoryId, minPrice: 0, maxPrice: 10000 })
    navigate(`/category/${categoryId}`)
  }

  const featuredProducts = products.slice(0, 4)

  if (loading) {
    return (
      <>
        <section className="py-20 md:py-32 bg-text text-background">
          <div className="container mx-auto px-6 text-center">
            <Skeleton className="h-12 w-3/4 mx-auto mb-6" />
            <Skeleton className="h-6 w-1/2 mx-auto" />
          </div>
        </section>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <Skeleton className="h-8 w-40 mb-8" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <CategorySkeleton key={i} />
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <Skeleton className="h-8 w-48 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </section>
      </>
    )
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => loadProducts()}
            className="text-accent hover:text-accent/80 transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-text text-background overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L50 50 L100 0" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Diseño minimalista,<br />
            experiencia excepcional.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-opacity-80 max-w-2xl mx-auto mb-10"
          >
            Una tienda de productos tecnológicos seleccionados con atención al detalle y un diseño que habla por sí mismo.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button
              onClick={() => setFilters({ category: null, minPrice: 0, maxPrice: 1000 })}
              className="bg-background text-text px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              Explorar productos
            </button>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-bold mb-8">Categorías</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, idx) => {
              const Icon = categoryIcons[category.id] || Cpu
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  onClick={() => handleCategoryClick(category.id)}
                  className="bg-gray-50 p-6 rounded-xl text-center cursor-pointer border border-gray-100 hover:border-accent/30 transition-all"
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <span className="text-lg font-medium">{category.name}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold">Productos Destacados</h2>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">No hay productos disponibles</p>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-accent text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Calidad Garantizada</h3>
              <p className="text-white/70 text-sm">Seleccionamos cada producto con cuidado para asegurar la mejor experiencia</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Envío Rápido</h3>
              <p className="text-white/70 text-sm">Entrega eficiente a todo el país en 2-3 días laborables</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Soporte 24/7</h3>
              <p className="text-white/70 text-sm">Nuestro equipo está disponible para ayudarte en cualquier momento</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
