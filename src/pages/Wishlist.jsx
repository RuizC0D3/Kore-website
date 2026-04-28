import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react'
import useWishlistStore from '../store/wishlist'
import useCartStore from '../store/cart'
import { formatPrice } from '../utils/format'
import { toast } from 'sonner'

const Wishlist = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore()
  const { addItem } = useCartStore()

  const handleAddToCart = (product) => {
    addItem({ ...product, quantity: 1 })
    toast.success('Agregado al carrito')
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Tu lista de favoritos</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Guarda tus productos favoritos aquí para encontrarlos rápidamente cuando estés listo para comprar.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-text text-white px-8 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
          >
            Explorar productos
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    )
  }

  const cartTotal = items.reduce((acc, item) => acc + item.price, 0)

  return (
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mis Favoritos</h1>
            <p className="text-gray-500">{items.length} producto{items.length !== 1 ? 's' : ''} guardado{items.length !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={clearWishlist}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" />
            Vaciar lista
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
            >
              <Link to={`/product/${product.id}`} className="block">
                <div className="aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-contain p-6 hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>

              <div className="p-4">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold">{formatPrice(product.price)}</span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="p-2 bg-accent text-white rounded-full hover:bg-emerald-600 transition-colors"
                    aria-label="Agregar al carrito"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(product.id)}
                  className="w-full mt-3 flex items-center justify-center gap-2 text-red-500 hover:text-red-600 transition-colors text-sm font-medium py-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-gray-50 rounded-xl p-6 flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-1">Valor total de tu lista</p>
            <p className="text-2xl font-bold">{formatPrice(cartTotal)}</p>
          </div>
          <Link
            to="/"
            className="bg-text text-white px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors inline-flex items-center gap-2"
          >
            Seguir comprando
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Wishlist
