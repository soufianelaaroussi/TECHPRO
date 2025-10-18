<template>
  <div class="product-detail-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="breadcrumb-separator">/</span>
        <router-link :to="`/${product?.category.toLowerCase().replace(' ', '-')}`">
          {{ product?.category }}
        </router-link>
        <span class="breadcrumb-separator">/</span>
        <span>{{ product?.name }}</span>
      </div>
      
      <div v-if="product" class="product-detail">
        <div class="product-detail__image">
          {{ getCategoryIcon(product.category) }}
        </div>
        <div class="product-detail__info">
          <p class="product-detail__category">{{ product.category }} > {{ product.subcategory }}</p>
          <h1>{{ product.name }}</h1>
          <div class="product-detail__rating">
            <div class="rating-stars">
              <StarRating :rating="product.rating" />
            </div>
            <span class="rating-count">({{ product.reviews }} reviews)</span>
          </div>
          <div class="product-detail__price">
            <span class="price-current">${{ product.price.toFixed(2) }}</span>
            <span v-if="product.originalPrice" class="price-original">
              ${{ product.originalPrice.toFixed(2) }}
            </span>
            <span v-if="product.discount" class="discount-badge">
              -{{ product.discount }}%
            </span>
          </div>
          
          <div class="product-detail__specs">
            <h3>Specifications</h3>
            <div class="specs-list">
              <div 
                v-for="(value, key) in product.specs" 
                :key="key"
                class="spec-item"
              >
                <span class="spec-label">{{ formatSpecKey(key) }}:</span>
                <span class="spec-value">{{ value }}</span>
              </div>
            </div>
          </div>
          
          <div class="quantity-selector">
            <label>Quantity:</label>
            <div class="quantity-controls">
              <button 
                class="quantity-btn" 
                @click="decreaseQuantity"
                :disabled="quantity <= 1"
              >
                -
              </button>
              <input 
                type="number" 
                v-model="quantity"
                class="quantity-input" 
                min="1" 
                max="10"
              >
              <button 
                class="quantity-btn" 
                @click="increaseQuantity"
                :disabled="quantity >= 10"
              >
                +
              </button>
            </div>
          </div>
          
          <div class="product-actions">
            <button 
              class="btn btn--primary btn--lg" 
              @click="addToCart"
              :disabled="!product.inStock"
            >
              {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
            </button>
          </div>
          
          <div class="product-features">
            <p>
              <i class="fas fa-check"></i> 
              {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
            </p>
            <p><i class="fas fa-truck"></i> Free shipping on orders over $99</p>
            <p><i class="fas fa-shield-alt"></i> 30-day return policy</p>
            <p><i class="fas fa-award"></i> 1-year warranty</p>
          </div>
        </div>
      </div>
      
      <div v-else class="product-not-found">
        <h2>Product not found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <router-link to="/" class="btn btn--primary">Back to Home</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import StarRating from '../components/StarRating.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()

const quantity = ref(1)

const product = computed(() => {
  return productsStore.getProductById(route.params.id)
})

const getCategoryIcon = (category) => {
  const icons = {
    'Laptops': '💻',
    'Accessories': '🎒'
  }
  return icons[category] || '📦'
}

const formatSpecKey = (key) => {
  return key.replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .replace(/([a-z])([A-Z])/g, '$1 $2')
}

const increaseQuantity = () => {
  if (quantity.value < 10) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = () => {
  if (product.value && product.value.inStock) {
    cartStore.addItem(product.value, quantity.value)
    // You could add a toast notification here
    alert(`${product.value.name} added to cart!`)
  }
}

onMounted(() => {
  if (!product.value) {
    // Product not found, could redirect to 404 or home
    console.log('Product not found')
  }
})

onMounted(() => {
  productsStore.init()
})
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-48);
  margin-top: var(--space-24);
}

.product-detail__image {
  background: var(--color-bg-2);
  border-radius: var(--radius-lg);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 80px;
  color: var(--color-text-secondary);
}

.product-detail__info h1 {
  margin-bottom: var(--space-16);
}

.product-detail__category {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-16);
}

.product-detail__rating {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  margin-bottom: var(--space-24);
}

.rating-count {
  color: var(--color-text-secondary);
}

.product-detail__price {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  margin-bottom: var(--space-32);
}

.product-detail__price .price-current {
  font-size: var(--font-size-4xl);
}

.price-original {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  text-decoration: line-through;
}

.discount-badge {
  background: var(--color-error);
  color: var(--color-white);
  padding: var(--space-4) var(--space-8);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
}

.product-detail__specs {
  margin-bottom: var(--space-32);
}

.product-detail__specs h3 {
  margin-bottom: var(--space-16);
}

.specs-list {
  display: grid;
  gap: var(--space-8);
}

.spec-item {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: var(--space-8);
  background: var(--color-bg-1);
  border-radius: var(--radius-sm);
}

.spec-label {
  font-weight: var(--font-weight-medium);
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  margin-bottom: var(--space-24);
}

.quantity-controls {
  display: flex;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
}

.quantity-btn {
  background: none;
  border: none;
  padding: var(--space-8) var(--space-12);
  cursor: pointer;
  font-size: var(--font-size-lg);
  color: var(--color-text);
}

.quantity-btn:hover:not(:disabled) {
  background: var(--color-secondary);
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-input {
  border: none;
  padding: var(--space-8) var(--space-12);
  text-align: center;
  width: 60px;
  border-left: 1px solid var(--color-border);
  border-right: 1px solid var(--color-border);
}

.product-features {
  margin-top: var(--space-32);
}

.product-features p {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin-bottom: var(--space-8);
  color: var(--color-text-secondary);
}

.product-features i {
  color: var(--color-success);
}

.product-not-found {
  text-align: center;
  padding: var(--space-80) var(--space-32);
}

.product-not-found h2 {
  margin-bottom: var(--space-16);
  color: var(--color-error);
}

.product-not-found p {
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

@media (max-width: 1024px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}
</style>
