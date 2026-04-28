import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Cpu, Zap, Monitor, Smartphone, Package, CheckCircle, XCircle } from 'lucide-react'
import useProductStore from '../store/products'
import useCartStore from '../store/cart'
import useCategoryStore from '../store/categories'

const categoryIcons = {
  'procesadores': Cpu,
  'tarjetas-graficas': Zap,
  'consolas': Monitor,
  'celulares': Smartphone,
}

const ProductDetail = () => {
  const { id } = useParams()
  const { products, loadProducts } = useProductStore()
  const { categories, loadCategories } = useCategoryStore()
  const { addItem } = useCartStore()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        await loadProducts()
        await loadCategories()
        const foundProduct = products.find((p) => p.id === Number(id))
        setProduct(foundProduct)
      } catch (err) {
        console.error('Error fetching product:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id, products, loadProducts, loadCategories])

  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId)
    return category?.name || 'Categoría'
  }

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId)
    const slug = category?.slug || ''
    const Icon = categoryIcons[slug] || Package
    return Icon
  }

  const handleAddToCart = async () => {
    if (product) {
      if (product.stock < quantity) {
        toast.error('Stock insuficiente', {
          description: `Solo hay ${product.stock} unidades disponibles`,
          icon: <XCircle className="w-5 h-5 text-red-500" />,
        })
        return
      }
      const result = await addItem({ ...product, quantity })
      if (result.success) {
        toast.success('Producto agregado', {
          description: `${product.name} se agregó al carrito`,
          icon: <CheckCircle className="w-5 h-5 text-green-500" />,
        })
      } else {
        toast.error('Error', {
          description: result.error,
          icon: <XCircle className="w-5 h-5 text-red-500" />,
        })
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500">Cargando producto...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Producto no encontrado</h2>
          <Link to="/" className="text-accent hover:text-accent/80 transition-colors">
            Volver a la tienda
          </Link>
        </div>
      </div>
    )
  }

  const hasStock = product.stock !== undefined && product.stock > 0
  const stockText =
    product.stock === undefined
      ? ''
      : product.stock === 0
      ? 'Agotado'
      : product.stock <= 5
      ? `Solo ${product.stock} disponibles`
      : ''

  const CategoryIcon = getCategoryIcon(product.category_id)

  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-contain p-8"
            />
          </div>

          {/* Details */}
          <div>
            <Link to="/" className="text-sm text-gray-500 hover:text-accent transition-colors mb-4 inline-block">
              ← Volver a la tienda
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full">
                <CategoryIcon className="w-4 h-4" />
                {getCategoryName(product.category_id)}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold">{product.price.toLocaleString('es-ES', { style: 'currency', currency: 'USD' })}</span>
            </div>

            {stockText && (
              <p className={`text-sm font-medium mb-4 ${stockText === 'Agotado' ? 'text-red-500' : 'text-gray-600'}`}>
                {stockText}
              </p>
            )}

            <div className="prose max-w-none text-gray-600 mb-8">
              <p>{product.description}</p>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-3 font-medium min-w-[2rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-gray-50 transition-colors"
                  disabled={!hasStock || (product.stock !== undefined && quantity >= product.stock)}
                >
                  +
                </button>
              </div>

              {hasStock ? (
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-text text-white py-4 rounded-lg font-medium hover:bg-accent transition-colors"
                >
                  Agregar al carrito
                </button>
              ) : (
                <button
                  disabled
                  className="flex-1 bg-gray-300 text-gray-500 py-4 rounded-lg font-medium cursor-not-allowed"
                >
                  Agotado
                </button>
              )}
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h3 className="font-semibold mb-4">Especificaciones</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-3">
                  <Package className="w-4 h-4 text-accent" />
                  <span>Disponibilidad: {hasStock ? 'En stock' : 'Agotado'}</span>
                </li>
                {product.category_id === 1 && (
                  <>
                    <li className="flex items-center gap-3">
                      <Cpu className="w-4 h-4 text-accent" />
                      <span>Procesador de alta velocidad</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Zap className="w-4 h-4 text-accent" />
                      <span>Optimizado para gaming y productividad</span>
                    </li>
                  </>
                )}
                {product.category_id === 2 && (
                  <>
                    <li className="flex items-center gap-3">
                      <Zap className="w-4 h-4 text-accent" />
                      <span>GPU de última generación</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Monitor className="w-4 h-4 text-accent" />
                      <span>Compatible con VR y 4K</span>
                    </li>
                  </>
                )}
                {product.category_id === 3 && (
                  <>
                    <li className="flex items-center gap-3">
                      <Monitor className="w-4 h-4 text-accent" />
                      <span>Experiencia de juego inmersiva</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Package className="w-4 h-4 text-accent" />
                      <span>Incluye mando y cables</span>
                    </li>
                  </>
                )}
                {product.category_id === 4 && (
                  <>
                    <li className="flex items-center gap-3">
                      <Smartphone className="w-4 h-4 text-accent" />
                      <span>Conectividad 5G</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Package className="w-4 h-4 text-accent" />
                      <span>Garantía del fabricante</span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ProductDetail
