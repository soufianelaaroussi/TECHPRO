<template>
  <div class="comparison-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="breadcrumb-separator">/</span>
        <span>Product Comparison</span>
      </div>
      
      <div class="comparison-header">
        <h1>Product Comparison</h1>
        <p v-if="comparisonStore.items.length > 0">
          Compare {{ comparisonStore.items.length }} product{{ comparisonStore.items.length !== 1 ? 's' : '' }}
        </p>
      </div>
      
      <div v-if="comparisonStore.items.length > 0" class="comparison-content">
        <div class="comparison-table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th class="comparison-table__feature">Feature</th>
                <th 
                  v-for="product in comparisonStore.items" 
                  :key="product.id"
                  class="comparison-table__product"
                >
                  <div class="product-header">
                    <div class="product-image">
                      {{ getCategoryIcon(product.category) }}
                    </div>
                    <h3>{{ product.name }}</h3>
                    <div class="product-price">${{ product.price.toFixed(2) }}</div>
                    <div class="product-rating">
                      <StarRating :rating="product.rating" />
                      <span>({{ product.reviews }})</span>
                    </div>
                    <div class="product-actions">
                      <button 
                        class="btn btn--primary btn--sm"
                        @click="addToCart(product)"
                      >
                        Add to Cart
                      </button>
                      <button 
                        class="btn btn--outline btn--sm"
                        @click="removeFromComparison(product)"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="spec in comparisonData.specs" :key="spec">
                <td class="comparison-table__feature">{{ formatSpecKey(spec) }}</td>
                <td 
                  v-for="product in comparisonStore.items" 
                  :key="`${product.id}-${spec}`"
                  class="comparison-table__value"
                >
                  {{ product.specs[spec] || '-' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="comparison-actions">
          <button 
            class="btn btn--secondary"
            @click="addAllToCart"
          >
            Add All to Cart
          </button>
          <button 
            class="btn btn--outline"
            @click="clearComparison"
          >
            Clear Comparison
          </button>
        </div>
      </div>
      
      <div v-else class="empty-comparison">
        <div class="empty-comparison__icon">
          <i class="fas fa-balance-scale"></i>
        </div>
        <h2>No products to compare</h2>
        <p>Add products to your comparison to see their features side by side!</p>
        <router-link to="/" class="btn btn--primary">
          Browse Products
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useComparisonStore } from '../stores/comparison'
import { useNotifications } from '../composables/useNotifications'
import StarRating from '../components/StarRating.vue'

const router = useRouter()
const cartStore = useCartStore()
const comparisonStore = useComparisonStore()
const { success, info } = useNotifications()

const comparisonData = computed(() => comparisonStore.getComparisonData())

const getCategoryIcon = (category) => {
  const icons = {
    'Laptops': '💻',
    'Power Tools': '🔋',
    'Hand Tools': '🔧',
    'Accessories': '🎒'
  }
  return icons[category] || '📦'
}

const formatSpecKey = (key) => {
  return key.replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .replace(/([a-z])([A-Z])/g, '$1 $2')
}

const addToCart = (product) => {
  cartStore.addItem(product)
  success(`${product.name} added to cart!`, 'Added to Cart')
}

const removeFromComparison = (product) => {
  comparisonStore.removeFromComparison(product.id)
  info(`${product.name} removed from comparison`, 'Removed from Comparison')
}

const addAllToCart = () => {
  comparisonStore.items.forEach(product => {
    cartStore.addItem(product)
  })
  success(`All ${comparisonStore.items.length} items added to cart!`, 'Added to Cart')
}

const clearComparison = () => {
  comparisonStore.clearComparison()
  info('Comparison cleared', 'Comparison Updated')
}
</script>

<style scoped>
.comparison-header {
  margin-bottom: var(--space-32);
  text-align: center;
}

.comparison-header h1 {
  margin-bottom: var(--space-8);
}

.comparison-header p {
  color: var(--color-text-secondary);
  margin: 0;
}

.comparison-table-wrapper {
  overflow-x: auto;
  margin-bottom: var(--space-32);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--color-surface);
}

.comparison-table th,
.comparison-table td {
  padding: var(--space-16);
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}

.comparison-table__feature {
  background: var(--color-bg-1);
  font-weight: var(--font-weight-semibold);
  width: 200px;
  min-width: 200px;
}

.comparison-table__product {
  background: var(--color-surface);
  text-align: center;
  vertical-align: top;
  min-width: 250px;
}

.comparison-table__value {
  text-align: center;
  color: var(--color-text-secondary);
}

.product-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-12);
}

.product-image {
  width: 80px;
  height: 80px;
  background: var(--color-bg-2);
  border-radius: var(--radius-base);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: var(--color-text-secondary);
}

.product-header h3 {
  font-size: var(--font-size-base);
  margin: 0;
  text-align: center;
  line-height: 1.3;
}

.product-price {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.product-rating {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.product-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  width: 100%;
}

.comparison-actions {
  display: flex;
  gap: var(--space-16);
  justify-content: center;
  padding: var(--space-32);
  border-top: 1px solid var(--color-border);
}

.empty-comparison {
  text-align: center;
  padding: var(--space-80) var(--space-32);
}

.empty-comparison__icon {
  font-size: 80px;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-32);
}

.empty-comparison h2 {
  margin-bottom: var(--space-16);
  color: var(--color-text-secondary);
}

.empty-comparison p {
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
  .comparison-table__product {
    min-width: 200px;
  }
  
  .comparison-actions {
    flex-direction: column;
  }
  
  .product-actions {
    flex-direction: column;
  }
}
</style>
