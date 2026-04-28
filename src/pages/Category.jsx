import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/Skeleton'
import FilterBar from '../components/FilterBar'
import useProductStore from '../store/products'
import useCategoryStore from '../store/categories'

const CategoryPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, loading, error, loadProducts, setFilters } = useProductStore()
  const { categories, getCategoryBySlug, loadCategories } = useCategoryStore()
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState([0, 10000])

  // Cargar productos y categorias al montar el componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        await loadCategories()
        await loadProducts()
      } catch (err) {
        console.error('Error fetching data:', err)
      }
    }
    fetchData()
  }, [loadCategories, loadProducts])

  // Manejar el cambio de categoria desde la URL (por slug)
  useEffect(() => {
    if (id && id !== 'all') {
      const category = getCategoryBySlug(id)
      if (category) {
        setSelectedCategory(category.id)
        setFilters({ category: category.id, minPrice: 0, maxPrice: 10000 })
      }
    } else {
      setSelectedCategory(null)
      setFilters({ category: null, minPrice: 0, maxPrice: 10000 })
    }
  }, [id, getCategoryBySlug, setFilters])

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    setFilters({ category: cat, minPrice: 0, maxPrice: 10000 })
    if (cat) {
      navigate(`/category/${cat}`)
    } else {
      navigate('/category/all')
    }
  }

  const handlePriceRangeChange = (range) => {
    setPriceRange(range)
    setFilters({ category: selectedCategory, minPrice: range[0], maxPrice: range[1] })
  }

  const handleClearFilters = () => {
    setPriceRange([0, 10000])
    setSelectedCategory(null)
    setFilters({ category: null, minPrice: 0, maxPrice: 10000 })
    navigate('/category/all')
  }

  // Filtrar productos por categoria y rango de precio
  const filteredByCategory = products.filter((p) => {
    const categoryMatch = !selectedCategory || p.category_id === selectedCategory
    const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1]
    return categoryMatch && priceMatch
  })

  const categoryTitle = getCategoryBySlug(id || 'all')?.name || 'Todos los productos'

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="h-6 w-20 bg-gray-200 rounded animate-pulse mb-6" />
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="h-10 w-48 bg-gray-200 rounded animate-pulse mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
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
    <div className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-8 text-sm text-gray-500">
          <Link to="/" className="hover:text-accent transition-colors">Inicio</Link>
          <span>/</span>
          <span>{categoryTitle}</span>
        </div>

        <h1 className="text-4xl font-bold mb-12">{categoryTitle}</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <FilterBar
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            onCategoryChange={handleCategoryChange}
            onPriceRangeChange={handlePriceRangeChange}
            onClearFilters={handleClearFilters}
          />

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <span className="text-gray-500">
                Mostrando {filteredByCategory.length} producto{filteredByCategory.length !== 1 ? 's' : ''}
              </span>
            </div>

            {filteredByCategory.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredByCategory.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500">No se encontraron productos en este rango</p>
                <button
                  onClick={handleClearFilters}
                  className="text-accent mt-4 hover:text-accent/80 transition-colors"
                >
                  Limpiar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default CategoryPage
