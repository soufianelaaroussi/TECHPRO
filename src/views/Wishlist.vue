<template>
  <div class="wishlist-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="breadcrumb-separator">/</span>
        <span>Wishlist</span>
      </div>
      
      <div class="wishlist-header">
        <h1>My Wishlist</h1>
        <p v-if="wishlistStore.items.length > 0">
          {{ wishlistStore.items.length }} item{{ wishlistStore.items.length !== 1 ? 's' : '' }} in your wishlist
        </p>
      </div>
      
      <div v-if="wishlistStore.items.length > 0" class="wishlist-content">
        <div class="wishlist-grid">
          <div 
            v-for="product in wishlistStore.items" 
            :key="product.id"
            class="wishlist-item"
          >
            <ProductCard :product="product" />
            <div class="wishlist-item__actions">
              <button 
                class="btn btn--primary btn--sm"
                @click="addToCart(product)"
              >
                Add to Cart
              </button>
              <button 
                class="btn btn--outline btn--sm"
                @click="removeFromWishlist(product)"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
        
        <div class="wishlist-actions">
          <button 
            class="btn btn--secondary"
            @click="addAllToCart"
          >
            Add All to Cart
          </button>
          <button 
            class="btn btn--outline"
            @click="clearWishlist"
          >
            Clear Wishlist
          </button>
        </div>
      </div>
      
      <div v-else class="empty-wishlist">
        <div class="empty-wishlist__icon">
          <i class="fas fa-heart"></i>
        </div>
        <h2>Your wishlist is empty</h2>
        <p>Start adding products you love to your wishlist!</p>
        <router-link to="/" class="btn btn--primary">
          Continue Shopping
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useNotifications } from '../composables/useNotifications'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const { success, info } = useNotifications()

const addToCart = (product) => {
  cartStore.addItem(product)
  success(`${product.name} added to cart!`, 'Added to Cart')
}

const removeFromWishlist = (product) => {
  wishlistStore.removeFromWishlist(product.id)
  info(`${product.name} removed from wishlist`, 'Removed from Wishlist')
}

const addAllToCart = () => {
  wishlistStore.items.forEach(product => {
    cartStore.addItem(product)
  })
  success(`All ${wishlistStore.items.length} items added to cart!`, 'Added to Cart')
}

const clearWishlist = () => {
  wishlistStore.clearWishlist()
  info('Wishlist cleared', 'Wishlist Updated')
}
</script>

<style scoped>
.wishlist-header {
  margin-bottom: var(--space-32);
  text-align: center;
}

.wishlist-header h1 {
  margin-bottom: var(--space-8);
}

.wishlist-header p {
  color: var(--color-text-secondary);
  margin: 0;
}

.wishlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-24);
  margin-bottom: var(--space-32);
}

.wishlist-item {
  position: relative;
}

.wishlist-item__actions {
  display: flex;
  gap: var(--space-12);
  margin-top: var(--space-16);
  justify-content: center;
}

.wishlist-actions {
  display: flex;
  gap: var(--space-16);
  justify-content: center;
  padding: var(--space-32);
  border-top: 1px solid var(--color-border);
}

.empty-wishlist {
  text-align: center;
  padding: var(--space-80) var(--space-32);
}

.empty-wishlist__icon {
  font-size: 80px;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-32);
}

.empty-wishlist h2 {
  margin-bottom: var(--space-16);
  color: var(--color-text-secondary);
}

.empty-wishlist p {
  margin-bottom: var(--space-32);
  color: var(--color-text-secondary);
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin-bottom: var(--space-24);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.breadcrumb a {
  color: var(--color-primary);
  text-decoration: none;
}

.breadcrumb-separator {
  color: var(--color-border);
}

@media (max-width: 768px) {
  .wishlist-grid {
    grid-template-columns: 1fr;
  }
  
  .wishlist-actions {
    flex-direction: column;
  }
  
  .wishlist-item__actions {
    flex-direction: column;
  }
}
</style>
