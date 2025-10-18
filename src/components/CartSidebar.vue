<template>
  <div class="cart-sidebar" :class="{ open: cartStore.isCartOpen }">
    <div class="cart-sidebar__header">
      <h3>Shopping Cart</h3>
      <button class="cart-close" @click="cartStore.closeCart">
        <i class="fas fa-times"></i>
      </button>
    </div>
    
    <div class="cart-sidebar__content">
      <div v-if="cartStore.items.length > 0">
        <div 
          v-for="item in cartStore.items" 
          :key="item.id"
          class="cart-item"
        >
          <div class="cart-item__image">
            {{ getCategoryIcon(item.category) }}
          </div>
          <div class="cart-item__info">
            <div class="cart-item__name">{{ item.name }}</div>
            <div class="cart-item__price">${{ item.price.toFixed(2) }}</div>
            <div class="cart-item__controls">
              <div class="cart-item__quantity">
                <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)">-</button>
                <span>{{ item.quantity }}</span>
                <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)">+</button>
              </div>
              <button class="cart-item__remove" @click="cartStore.removeItem(item.id)">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
        <button class="btn btn--outline" @click="cartStore.closeCart">
          Continue Shopping
        </button>
      </div>
    </div>
    
    <div v-if="cartStore.items.length > 0" class="cart-sidebar__footer">
      <div class="cart-total">
        <span>Total: <span>${{ cartStore.total.toFixed(2) }}</span></span>
      </div>
      <button 
        class="btn btn--primary btn--full-width" 
        @click="goToCheckout"
      >
        Checkout
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const getCategoryIcon = (category) => {
  const icons = {
    'Laptops': '💻',
    'Accessories': '🎒'
  }
  return icons[category] || '📦'
}

const goToCheckout = () => {
  cartStore.closeCart()
  router.push('/checkout')
}
</script>

<style scoped>
.cart-sidebar {
  position: fixed;
  top: 0;
  right: -400px;
  width: 400px;
  height: 100vh;
  background: var(--color-surface);
  border-left: 1px solid var(--color-border);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transition: right 0.25s ease;
}

.cart-sidebar.open {
  right: 0;
}

.cart-sidebar__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-20);
  border-bottom: 1px solid var(--color-border);
}

.cart-close {
  background: none;
  border: none;
  font-size: var(--font-size-xl);
  cursor: pointer;
  color: var(--color-text);
  padding: var(--space-4);
}

.cart-sidebar__content {
  flex: 1;
  overflow-y: auto;
  padding: var(--space-20);
}

.cart-item {
  display: flex;
  gap: var(--space-12);
  padding: var(--space-16) 0;
  border-bottom: 1px solid var(--color-card-border);
}

.cart-item__image {
  width: 60px;
  height: 60px;
  background: var(--color-bg-2);
  border-radius: var(--radius-base);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  flex-shrink: 0;
}

.cart-item__info {
  flex: 1;
}

.cart-item__name {
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--space-4);
  font-size: var(--font-size-sm);
}

.cart-item__price {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-8);
}

.cart-item__controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart-item__quantity {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}

.cart-item__quantity button {
  background: var(--color-secondary);
  border: none;
  border-radius: var(--radius-sm);
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-size: var(--font-size-xs);
}

.cart-item__remove {
  background: none;
  border: none;
  color: var(--color-error);
  cursor: pointer;
  font-size: var(--font-size-sm);
  padding: var(--space-2);
}

.cart-sidebar__footer {
  padding: var(--space-20);
  border-top: 1px solid var(--color-border);
}

.cart-total {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-16);
  text-align: center;
}

.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  padding: var(--space-32);
}

.cart-empty i {
  font-size: 64px;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-24);
}

.cart-empty p {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-24);
}

@media (max-width: 768px) {
  .cart-sidebar {
    width: 100vw;
    right: -100vw;
  }
  
  .cart-sidebar.open {
    right: 0;
  }
}
</style>
