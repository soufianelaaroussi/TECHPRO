import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const categories = ref([])
  const features = ref([])
  const isLoading = ref(false)
  const isLoaded = ref(false)
  const error = ref(null)

  const init = async () => {
    if (isLoaded.value || isLoading.value) return
    isLoading.value = true
    error.value = null
    try {
      const [categoriesRes, featuresRes, productsRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/features'),
        fetch('/api/products')
      ])
      if (!categoriesRes.ok || !featuresRes.ok || !productsRes.ok) {
        throw new Error('Failed to load catalog')
      }
      categories.value = await categoriesRes.json()
      features.value = await featuresRes.json()
      const productsData = await productsRes.json()
      products.value = productsData.products || productsData // Handle both paginated and non-paginated responses
      isLoaded.value = true
    } catch (e) {
      error.value = e instanceof Error ? e.message : String(e)
    } finally {
      isLoading.value = false
    }
  }

  const fetchProducts = async (params = {}) => {
    const queryParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        queryParams.append(key, value)
      }
    })
    
    const response = await fetch(`/api/products?${queryParams}`)
    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }
    return await response.json()
  }

  const getProductById = (id) => {
    return products.value.find(product => product.id === parseInt(id))
  }

  const getProductsByCategory = (category) => {
    const categoryName = category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())
    return products.value.filter(product => 
      product.category.toLowerCase().replace(' ', '-') === category ||
      product.category === categoryName
    )
  }

  const searchProducts = (query) => {
    const searchTerm = query.toLowerCase()
    return products.value.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.subcategory.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm)
    )
  }

  const filterProducts = (products, filters) => {
    return products.filter(product => {
      // Price filter
      if (filters.minPrice && product.price < filters.minPrice) return false
      if (filters.maxPrice && product.price > filters.maxPrice) return false
      
      // Brand filter
      if (filters.brands && filters.brands.length > 0 && !filters.brands.includes(product.brand)) return false
      
      // Rating filter
      if (filters.minRating && product.rating < filters.minRating) return false
      
      return true
    })
  }

  const sortProducts = (products, sortBy) => {
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
          return a.name.localeCompare(b.name)
        case 'newest':
          return b.id - a.id
        default:
          return 0
      }
    })
  }

  return {
    products,
    categories,
    features,
    isLoading,
    isLoaded,
    error,
    init,
    fetchProducts,
    getProductById,
    getProductsByCategory,
    searchProducts,
    filterProducts,
    sortProducts
  }
})
