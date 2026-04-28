import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { apiService } from '../services/api'

const useCartStore = create(
  persist(
    (set, get) => ({
  items: [],
  total: 0,
  itemCount: 0,
  isOpen: false,
  stock: {},

  addItem: async (product) => {
    const { stock, items } = get()
    const currentStock = stock[product.id]

    if (currentStock !== undefined && currentStock < 1) {
      return { success: false, error: 'Producto agotado' }
    }

    if (currentStock !== undefined && product.quantity > currentStock) {
      return { success: false, error: `Solo hay ${currentStock} unidades disponibles` }
    }

    const existingItem = items.find((item) => item.id === product.id)
    if (existingItem) {
      const newQuantity = existingItem.quantity + product.quantity
      if (currentStock !== undefined && newQuantity > currentStock) {
        return { success: false, error: `Solo hay ${currentStock} unidades disponibles` }
      }
      set((state) => ({
        items: state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: newQuantity }
            : item
        ),
        itemCount: state.itemCount + product.quantity,
      }))
    } else {
      set((state) => ({
        items: [...state.items, product],
        itemCount: state.itemCount + product.quantity,
      }))
    }
    return { success: true }
  },

  removeItem: (id) =>
    set((state) => {
      const itemToRemove = state.items.find((item) => item.id === id)
      return {
        items: state.items.filter((item) => item.id !== id),
        itemCount: state.itemCount - (itemToRemove?.quantity || 0),
      }
    }),

  updateQuantity: async (id, quantity) => {
    const { stock, items } = get()
    const currentStock = stock[id]

    if (currentStock !== undefined && quantity > currentStock) {
      return { success: false, error: `Solo hay ${currentStock} unidades disponibles` }
    }

    if (quantity <= 0) {
      set((state) => {
        const item = state.items.find((item) => item.id === id)
        return {
          items: state.items.filter((item) => item.id !== id),
          itemCount: state.itemCount - (item?.quantity || 0),
        }
      })
      return { success: true }
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, quantity } : item
      ),
    }))
    return { success: true }
  },

  checkStock: async (productId, quantity) => {
    try {
      const product = await apiService.getProductById(productId)
      const currentStock = product?.stock ?? 0
      set((state) => ({
        stock: { ...state.stock, [productId]: currentStock }
      }))
      return currentStock
    } catch (err) {
      console.error('Error checking stock:', err)
      return 0
    }
  },

  clearCart: () => set({ items: [], itemCount: 0, stock: {} }),

  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
}), {
  name: 'kore-cart',
  storage: createJSONStorage(() => localStorage),
  partialize: (state) => ({ items: state.items, itemCount: state.itemCount }),
})
)

export default useCartStore
