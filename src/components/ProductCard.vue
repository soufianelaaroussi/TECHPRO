<template>
  <div class="product-card" @click="goToProduct">
    <div class="product-card__image">
      {{ getCategoryIcon(product.category) }}
    </div>
    <div class="product-card__content">
      <p class="product-card__category">{{ product.category }}</p>
      <h3 class="product-card__title">{{ product.name }}</h3>
      <div class="product-card__rating">
        <div class="rating-stars">
          <StarRating :rating="product.rating" />
        </div>
        <span class="rating-count">({{ product.reviews }})</span>
      </div>
      <div class="product-card__price">
        <span class="price-current">${{ product.price.toFixed(2) }}</span>
        <span v-if="product.originalPrice" class="price-original">
          ${{ product.originalPrice.toFixed(2) }}
        </span>
        <span v-if="product.discount" class="discount-badge">
          -{{ product.discount }}%
        </span>
      </div>
      <div class="product-card__actions">
        <button 
          class="add-to-cart-btn" 
          @click.stop="addToCart"
        >
          Add to Cart
        </button>
        <div class="product-card__secondary-actions">
          <WishlistButton 
            :product="product" 
            @click.stop
          />
          <ComparisonButton 
            :product="product" 
            @click.stop
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useNotifications } from '../composables/useNotifications'
import StarRating from './StarRating.vue'
import WishlistButton from './WishlistButton.vue'
import ComparisonButton from './ComparisonButton.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()
const cartStore = useCartStore()
const { success } = useNotifications()

const getCategoryIcon = (category) => {
  const icons = {
    'Laptops': '💻',
    'Power Tools': '🔋',
    'Hand Tools': '🔧',
    'Accessories': '🎒'
  }
  return icons[category] || '📦'
}

const goToProduct = () => {
  router.push(`/product/${props.product.id}`)
}

const addToCart = () => {
  cartStore.addItem(props.product)
  success(`${props.product.name} added to cart!`, 'Added to Cart')
}
</script>

<style scoped>
.product-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-card-border);
  overflow: hidden;
  transition: all 0.25s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.product-card__image {
  width: 100%;
  height: 200px;
  background: var(--color-bg-2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  color: var(--color-text-secondary);
}

.product-card__content {
  padding: var(--space-20);
}

.product-card__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-8);
  line-height: var(--line-height-tight);
}

.product-card__category {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-12);
}

.product-card__rating {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  margin-bottom: var(--space-12);
}

.rating-count {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.product-card__price {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin-bottom: var(--space-16);
}

.price-current {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.price-original {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  text-decoration: line-through;
}

.discount-badge {
  background: var(--color-error);
  color: var(--color-white);
  padding: var(--space-2) var(--space-6);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
}

.product-card__actions {
  display: flex;
  gap: var(--space-8);
  align-items: center;
}

.product-card__secondary-actions {
  display: flex;
  gap: var(--space-4);
}

.add-to-cart-btn {
  flex: 1;
  padding: var(--space-8) var(--space-16);
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  border-radius: var(--radius-base);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.15s ease;
}

.add-to-cart-btn:hover {
  background: var(--color-primary-hover);
}
</style>
