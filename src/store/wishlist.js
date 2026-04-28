import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const { items } = get()
        if (items.find((item) => item.id === product.id)) {
          return { success: false, message: 'Ya está en favoritos' }
        }
        set((state) => ({
          items: [...state.items, product],
        }))
        return { success: true }
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }))
      },

      toggleItem: (product) => {
        const { items } = get()
        const exists = items.find((item) => item.id === product.id)
        if (exists) {
          get().removeItem(product.id)
          return { success: false, action: 'removed' }
        } else {
          get().addItem(product)
          return { success: true, action: 'added' }
        }
      },

      isInWishlist: (id) => {
        const { items } = get()
        return items.some((item) => item.id === id)
      },

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'kore-wishlist',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

export default useWishlistStore
