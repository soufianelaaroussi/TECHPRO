import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const isCartOpen = ref(false)

  // Load from localStorage on initialization
  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem('cart')
      if (stored) {
        items.value = JSON.parse(stored)
      }
    } catch (e) {
      console.warn('Failed to load cart from localStorage:', e)
    }
  }

  // Save to localStorage whenever items change
  watch(items, (newItems) => {
    try {
      localStorage.setItem('cart', JSON.stringify(newItems))
    } catch (e) {
      console.warn('Failed to save cart to localStorage:', e)
    }
  }, { deep: true })

  // Initialize
  loadFromStorage()

  const itemCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  const total = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  function addItem(product, quantity = 1) {
    const existingItem = items.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
  }

  function removeItem(productId) {
    items.value = items.value.filter(item => item.id !== productId)
  }

  function updateQuantity(productId, quantity) {
    const item = items.value.find(item => item.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeItem(productId)
      } else {
        item.quantity = Math.max(1, Math.min(10, quantity)) // Clamp between 1-10
      }
    }
  }

  function clear() {
    items.value = []
  }

  function openCart() {
    isCartOpen.value = true
  }

  function closeCart() {
    isCartOpen.value = false
  }

  function toggleCart() {
    isCartOpen.value = !isCartOpen.value
  }

  return {
    items,
    isCartOpen,
    itemCount,
    total,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    openCart,
    closeCart,
    toggleCart
  }
})
