import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useComparisonStore = defineStore('comparison', () => {
  const items = ref([])
  const maxItems = 4 // Maximum products that can be compared

  // Load from localStorage on initialization
  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem('comparison')
      if (stored) {
        items.value = JSON.parse(stored)
      }
    } catch (e) {
      console.warn('Failed to load comparison from localStorage:', e)
    }
  }

  // Save to localStorage whenever items change
  watch(items, (newItems) => {
    try {
      localStorage.setItem('comparison', JSON.stringify(newItems))
    } catch (e) {
      console.warn('Failed to save comparison to localStorage:', e)
    }
  }, { deep: true })

  // Initialize
  loadFromStorage()

  const itemCount = computed(() => items.value.length)
  const canAddMore = computed(() => items.value.length < maxItems)
  const isInComparison = (productId) => {
    return items.value.some(item => item.id === productId)
  }

  function addToComparison(product) {
    if (isInComparison(product.id)) {
      return { success: false, message: 'Product already in comparison' }
    }
    
    if (items.value.length >= maxItems) {
      return { success: false, message: `Maximum ${maxItems} products can be compared` }
    }
    
    items.value.push(product)
    return { success: true, message: 'Product added to comparison' }
  }

  function removeFromComparison(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
      return { success: true, message: 'Product removed from comparison' }
    }
    return { success: false, message: 'Product not found in comparison' }
  }

  function toggleComparison(product) {
    if (isInComparison(product.id)) {
      return removeFromComparison(product.id)
    } else {
      return addToComparison(product)
    }
  }

  function clearComparison() {
    items.value = []
  }

  // Get comparison data for display
  const getComparisonData = () => {
    if (items.value.length === 0) return null
    
    const specs = new Set()
    items.value.forEach(product => {
      Object.keys(product.specs || {}).forEach(spec => specs.add(spec))
    })
    
    return {
      products: items.value,
      specs: Array.from(specs),
      categories: [...new Set(items.value.map(p => p.category))]
    }
  }

  return {
    items,
    itemCount,
    canAddMore,
    maxItems,
    isInComparison,
    addToComparison,
    removeFromComparison,
    toggleComparison,
    clearComparison,
    getComparisonData
  }
})
