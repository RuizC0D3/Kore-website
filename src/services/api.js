import { supabase } from '../utils/supabase'

export const apiService = {
  // Products
  async getProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, description, stock, image_url, category_id')
        .order('id', { ascending: true })

      if (error) throw error

      return data || []
    } catch (err) {
      console.error('Error fetching products:', err)
      throw new Error('Failed to fetch products')
    }
  },

  async getProductById(id) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, description, stock, image_url, category_id')
        .eq('id', id)
        .single()

      if (error) throw error
      return data || null
    } catch (err) {
      console.error('Error fetching product:', err)
      return null
    }
  },

  async getProductsByCategory(categoryId) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, description, stock, image_url, category_id')
        .eq('category_id', categoryId)
        .order('id', { ascending: true })

      if (error) throw error
      return data || []
    } catch (err) {
      console.error('Error fetching products by category:', err)
      throw new Error('Failed to fetch products')
    }
  },

  // Categories
  async getCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug')
        .order('id', { ascending: true })

      if (error) throw error
      return data || []
    } catch (err) {
      console.error('Error fetching categories:', err)
      throw new Error('Failed to fetch categories')
    }
  },

  // Categories by slug
  async getCategoryBySlug(slug) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug')
        .eq('slug', slug)
        .single()

      if (error) throw error
      return data || null
    } catch (err) {
      console.error('Error fetching category:', err)
      return null
    }
  },

  // Stock management
  async updateStock(productId, quantityChange) {
    try {
      const { data: product, error: fetchError } = await supabase
        .from('products')
        .select('stock')
        .eq('id', productId)
        .single()

      if (fetchError) throw fetchError

      const newStock = product.stock + quantityChange
      if (newStock < 0) return false

      const { error } = await supabase
        .from('products')
        .update({ stock: newStock })
        .eq('id', productId)

      if (error) throw error
      return true
    } catch (err) {
      console.error('Error updating stock:', err)
      return false
    }
  },

  // Checkout and order processing
  async processCheckout(cartItems) {
    try {
      const updates = cartItems.map(async (item) => {
        const { data: product, error: fetchError } = await supabase
          .from('products')
          .select('stock')
          .eq('id', item.id)
          .single()

        if (fetchError) throw fetchError

        const newStock = product.stock - item.quantity
        if (newStock < 0) {
          throw new Error(`Stock insuficiente para el producto ${item.id}`)
        }

        const { error } = await supabase
          .from('products')
          .update({ stock: newStock })
          .eq('id', item.id)

        if (error) throw error
        return true
      })

      await Promise.all(updates)
      return { success: true }
    } catch (err) {
      console.error('Error processing checkout:', err)
      return { success: false, error: err instanceof Error ? err.message : 'Error al procesar el pedido' }
    }
  },

  async getProductsWithCategories() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, price, description, stock, image_url, category_id, categories(name, slug)')
        .order('id', { ascending: true })

      if (error) throw error
      return data || []
    } catch (err) {
      console.error('Error fetching products with categories:', err)
      throw new Error('Failed to fetch products')
    }
  },
}

export default apiService
