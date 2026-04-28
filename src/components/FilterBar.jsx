import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import useCategoryStore from '../store/categories'

const FilterBar = ({ selectedCategory, priceRange, onCategoryChange, onPriceRangeChange, onClearFilters }) => {
  const [minPrice, setMinPrice] = useState(priceRange[0])
  const [maxPrice, setMaxPrice] = useState(priceRange[1])
  const { categories, loadCategories } = useCategoryStore()

  useEffect(() => {
    setMinPrice(priceRange[0])
    setMaxPrice(priceRange[1])
  }, [priceRange])

  useEffect(() => {
    if (categories.length === 0) {
      loadCategories()
    }
  }, [categories.length, loadCategories])

  const handleApplyPriceFilter = () => {
    onPriceRangeChange([minPrice, maxPrice])
  }

  const hasActiveFilters = selectedCategory || priceRange[0] > 0 || priceRange[1] < 10000

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-lg">Filtros</h3>
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="p-1.5 hover:bg-red-50 rounded-full transition-colors group"
              aria-label="Limpiar filtros"
            >
              <X className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
            </button>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Categoría</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === null}
                    onChange={() => onCategoryChange(null)}
                    className="peer w-4 h-4 text-accent border-gray-300 focus:ring-accent cursor-pointer"
                  />
                </div>
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">Todos</span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat.id}
                    onChange={() => onCategoryChange(cat.id)}
                    className="w-4 h-4 text-accent border-gray-300 focus:ring-accent cursor-pointer"
                  />
                  <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Rango de precio</h4>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                <input
                  type="number"
                  value={minPrice || ''}
                  onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                  placeholder="Mín"
                  className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                />
              </div>
              <span className="text-gray-300">-</span>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                <input
                  type="number"
                  value={maxPrice || ''}
                  onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
                  placeholder="Máx"
                  className="w-full pl-6 pr-2 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
                />
              </div>
            </div>
            <button
              onClick={handleApplyPriceFilter}
              className="w-full bg-text text-white py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default FilterBar
