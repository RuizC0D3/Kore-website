import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Search, X, ShoppingCart, Menu, Heart } from 'lucide-react'
import useCartStore from '../store/cart'
import useProductStore from '../store/products'
import useWishlistStore from '../store/wishlist'

const Navbar = () => {
  const { itemCount, toggleCart } = useCartStore()
  const { setSearchQuery } = useProductStore()
  const { items: wishlistItems } = useWishlistStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm.trim()) {
        setSearchQuery(searchTerm)
        if (location.pathname !== '/category/all') {
          navigate('/category/all')
        }
      } else {
        setSearchQuery('')
      }
    }, 300)

    return () => clearTimeout(delayDebounce)
  }, [searchTerm, setSearchQuery, navigate, location.pathname])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate('/category/all')
    }
  }

  const closeSearch = () => {
    setIsSearchOpen(false)
    setSearchTerm('')
    setSearchQuery('')
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/80 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl md:text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          KORE
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/about" className="text-sm font-medium hover:text-accent transition-colors">
            Sobre Nosotros
          </Link>
          <Link to="/contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contacto
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link to="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block" aria-label="Favoritos">
            <Heart className="w-5 h-5" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {isSearchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 flex-1 md:flex-none">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar productos..."
                autoFocus
                className="w-48 md:w-64 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
              <button
                type="button"
                onClick={closeSearch}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          <Link to="/cart" className="relative group hidden md:block">
            <ShoppingCart
              className="w-6 h-6 text-text hover:text-accent transition-colors"
            />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            onClick={toggleCart}
            className="md:hidden relative p-2 text-text hover:text-accent transition-colors"
            aria-label="Abrir carrito"
          >
            <ShoppingCart className="w-6 h-6" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-text hover:text-accent transition-colors"
            aria-label="Menú"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4">
          <Link
            to="/about"
            className="block text-sm font-medium hover:text-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Sobre Nosotros
          </Link>
          <Link
            to="/contact"
            className="block text-sm font-medium hover:text-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contacto
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar
