import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { toast } from 'sonner'
import useWishlistStore from '../store/wishlist'

const ProductCard = ({ product, index }) => {
  const { toggleItem, isInWishlist } = useWishlistStore()
  const [isFavorite, setIsFavorite] = useState(() => isInWishlist(product.id))
  const hasStock = product.stock !== undefined && product.stock > 0
  const isLowStock = product.stock !== undefined && product.stock <= 5
  const stockText =
    product.stock === undefined
      ? ''
      : product.stock === 0
      ? 'Agotado'
      : product.stock <= 5
      ? `Solo ${product.stock} disponibles`
      : ''

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const result = toggleItem(product)
    setIsFavorite(result.action === 'added')
    if (result.action === 'added') {
      toast.success('Agregado a favoritos')
    } else {
      toast.info('Eliminado de favoritos')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className={`group relative ${!hasStock ? 'opacity-70' : ''}`}
    >
      <div className="relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
        <Link to={`/product/${product.id}`} className="block">
          <div className="aspect-square overflow-hidden bg-gray-50">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-6"
            />
          </div>

          <div className="p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg leading-tight group-hover:text-accent transition-colors">
                {product.name}
              </h3>
              <button
                onClick={handleFavoriteClick}
                className={`p-1.5 rounded-full transition-all ${
                  isFavorite
                    ? 'bg-red-50 text-red-500'
                    : 'text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100'
                }`}
                aria-label="Agregar a favoritos"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>

            <div className="flex items-center justify-between mt-4">
              <span className="text-xl font-bold">{product.price.toLocaleString('es-ES', { style: 'currency', currency: 'USD' })}</span>
            </div>

            {stockText && (
              <p className={`text-xs mt-2 font-medium ${isLowStock ? 'text-red-500' : 'text-gray-400'}`}>
                {stockText}
              </p>
            )}
          </div>
        </Link>

        {!hasStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <span className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg shadow-lg">
              Agotado
            </span>
          </div>
        ) : (
          <Link
            to={`/product/${product.id}`}
            className="absolute bottom-4 right-12 bg-text text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-accent transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </Link>
        )}

        {hasStock && (
          <Link
            to={`/product/${product.id}`}
            className="absolute bottom-4 right-4 bg-accent text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-600 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </Link>
        )}
      </div>
    </motion.div>
  )
}

export default ProductCard
