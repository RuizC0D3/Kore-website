import { create } from 'zustand'

const useCategoryStore = create((set, get) => ({
  categories: [],
  loading: false,
  error: null,

  loadCategories: async () => {
    try {
      set({ loading: true, error: null })
      const { default: api } = await import('../services/api')
      const categories = await api.getCategories()
      set({ categories, loading: false })
    } catch (err) {
      set({ loading: false, error: err instanceof Error ? err.message : 'Error desconocido' })
    }
  },

  getCategoryBySlug: (slug) => {
    const { categories } = get()
    return categories.find((c) => c.slug === slug)
  },
}))

export default useCategoryStore
