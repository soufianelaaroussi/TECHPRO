import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref([])

  // Load from localStorage on initialization
  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem('wishlist')
      if (stored) {
        items.value = JSON.parse(stored)
      }
    } catch (e) {
      console.warn('Failed to load wishlist from localStorage:', e)
    }
  }

  // Save to localStorage whenever items change
  watch(items, (newItems) => {
    try {
      localStorage.setItem('wishlist', JSON.stringify(newItems))
    } catch (e) {
      console.warn('Failed to save wishlist to localStorage:', e)
    }
  }, { deep: true })

  // Initialize
  loadFromStorage()

  const itemCount = computed(() => items.value.length)

  const isInWishlist = (productId) => {
    return items.value.some(item => item.id === productId)
  }

  function addToWishlist(product) {
    if (!isInWishlist(product.id)) {
      items.value.push(product)
      return true
    }
    return false
  }

  function removeFromWishlist(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
      return true
    }
    return false
  }

  function toggleWishlist(product) {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      return false
    } else {
      addToWishlist(product)
      return true
    }
  }

  function clearWishlist() {
    items.value = []
  }

  return {
    items,
    itemCount,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist
  }
})
