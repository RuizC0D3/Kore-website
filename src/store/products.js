import { create } from 'zustand'

const useProductStore = create((set, get) => ({
  products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  searchQuery: '',
  filters: {
    category: null,
    minPrice: 0,
    maxPrice: 10000,
  },

  setProducts: (products) => set({ products, filteredProducts: products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSearchQuery: (query) =>
    set((state) => {
      const newQuery = query
      let filtered = [...state.products]

      if (newQuery) {
        const q = newQuery.toLowerCase()
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
      }

      return { searchQuery: newQuery, filteredProducts: filtered }
    }),

  setFilters: (filters) => {
    set({ filters })
    // Filtrar productos inmediatamente despues de establecer los filtros
    const { products, filters: filterState } = get()
    let filtered = [...products]

    if (filterState.category) {
      filtered = filtered.filter((p) => p.category_id === filterState.category)
    }

    filtered = filtered.filter((p) => p.price >= filterState.minPrice && p.price <= filterState.maxPrice)

    set({ filteredProducts: filtered })
  },

  loadProducts: async () => {
    try {
      set({ loading: true, error: null })
      const { default: api } = await import('../services/api')
      const products = await api.getProducts()
      set({ products, filteredProducts: products, loading: false })
    } catch (err) {
      set({ loading: false, error: err instanceof Error ? err.message : 'Error desconocido' })
    }
  },
}))

export default useProductStore
