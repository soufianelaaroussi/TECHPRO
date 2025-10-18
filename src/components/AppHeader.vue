<template>
  <header class="header" id="header">
    <div class="container">
      <div class="header__content">
        <div class="header__logo">
          <router-link to="/">
            <h1>TechPro</h1>
          </router-link>
        </div>
        
        <nav class="header__nav" :class="{ 'mobile-open': isMobileMenuOpen }">
          <router-link 
            v-for="category in categories" 
            :key="category.id"
            :to="`/${category.name.toLowerCase().replace(' ', '-')}`"
            class="nav-link"
            :class="{ active: $route.path.includes(category.name.toLowerCase().replace(' ', '-')) }"
            @click="closeMobileMenu"
          >
            {{ category.name }}
          </router-link>
        </nav>
        
        <div class="header__search">
          <input 
            type="text" 
            v-model="searchQuery"
            @input="handleSearch"
            placeholder="Search products..." 
            class="search-input"
          >
          <button class="search-btn" @click="performSearch">
            <i class="fas fa-search"></i>
          </button>
        </div>
        
        <div class="header__actions">
          <button class="wishlist-btn" @click="goToWishlist">
            <i class="fas fa-heart"></i>
            <span class="wishlist-count" v-if="wishlistStore.itemCount > 0">
              {{ wishlistStore.itemCount }}
            </span>
          </button>
          <button class="comparison-btn" @click="goToComparison">
            <i class="fas fa-balance-scale"></i>
            <span class="comparison-count" v-if="comparisonStore.itemCount > 0">
              {{ comparisonStore.itemCount }}
            </span>
          </button>
          <button class="cart-btn" @click="cartStore.toggleCart">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count" v-if="cartStore.itemCount > 0">
              {{ cartStore.itemCount }}
            </span>
          </button>
          <button class="mobile-menu-btn" @click="toggleMobileMenu">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useComparisonStore } from '../stores/comparison'
import { useProductsStore } from '../stores/products'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const comparisonStore = useComparisonStore()
const productsStore = useProductsStore()

const searchQuery = ref('')
const isMobileMenuOpen = ref(false)

const categories = computed(() => productsStore.categories)

const handleSearch = () => {
  if (searchQuery.value.length > 2) {
    performSearch()
  }
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    // Navigate to laptops page and show search results
    router.push('/laptops')
    // In a real app, you'd pass search query as a prop or use query params
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const goToWishlist = () => {
  router.push('/wishlist')
}

const goToComparison = () => {
  router.push('/comparison')
}
</script>

<style scoped>
.header {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: var(--shadow-sm);
}

.header__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-16) 0;
  gap: var(--space-24);
}

.header__logo h1 {
  color: var(--color-primary);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  margin: 0;
}

.header__logo a {
  text-decoration: none;
}

.header__nav {
  display: flex;
  gap: var(--space-24);
}

.nav-link {
  color: var(--color-text);
  font-weight: var(--font-weight-medium);
  padding: var(--space-8) var(--space-16);
  border-radius: var(--radius-base);
  transition: all var(--duration-fast) var(--ease-standard);
  text-decoration: none;
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
  background: rgba(var(--color-primary-blue-rgb), 0.1);
}

.header__search {
  display: flex;
  flex: 1;
  max-width: 400px;
}

.search-input {
  flex: 1;
  padding: var(--space-10) var(--space-16);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base) 0 0 var(--radius-base);
  font-size: var(--font-size-base);
}

.search-btn {
  padding: var(--space-10) var(--space-16);
  background: var(--color-primary);
  color: var(--color-white);
  border: 1px solid var(--color-primary);
  border-radius: 0 var(--radius-base) var(--radius-base) 0;
  cursor: pointer;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-16);
}

.cart-btn {
  position: relative;
  background: none;
  border: none;
  font-size: var(--font-size-xl);
  color: var(--color-text);
  cursor: pointer;
  padding: var(--space-8);
  border-radius: var(--radius-base);
  transition: color var(--duration-fast) var(--ease-standard);
}

.cart-btn:hover {
  color: var(--color-primary);
}

.wishlist-btn {
  position: relative;
  background: none;
  border: none;
  font-size: var(--font-size-xl);
  color: var(--color-text);
  cursor: pointer;
  padding: var(--space-8);
  border-radius: var(--radius-base);
  transition: color var(--duration-fast) var(--ease-standard);
}

.wishlist-btn:hover {
  color: var(--color-error);
}

.wishlist-count {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--color-error);
  color: var(--color-white);
  border-radius: var(--radius-full);
  padding: var(--space-2) var(--space-6);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  min-width: 18px;
  text-align: center;
}

.comparison-btn {
  position: relative;
  background: none;
  border: none;
  font-size: var(--font-size-xl);
  color: var(--color-text);
  cursor: pointer;
  padding: var(--space-8);
  border-radius: var(--radius-base);
  transition: color var(--duration-fast) var(--ease-standard);
}

.comparison-btn:hover {
  color: var(--color-primary);
}

.comparison-count {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--radius-full);
  padding: var(--space-2) var(--space-6);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  min-width: 18px;
  text-align: center;
}

.cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--radius-full);
  padding: var(--space-2) var(--space-6);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  min-width: 18px;
  text-align: center;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: var(--font-size-xl);
  color: var(--color-text);
  cursor: pointer;
  padding: var(--space-8);
}

@media (max-width: 768px) {
  .header__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--color-surface);
    flex-direction: column;
    padding: var(--space-16);
    box-shadow: var(--shadow-lg);
    border-top: 1px solid var(--color-border);
  }
  
  .header__nav.mobile-open {
    display: flex;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .header__search {
    max-width: 200px;
  }
}

@media (max-width: 480px) {
  .header__search {
    display: none;
  }
}
</style>
