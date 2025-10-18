<template>
  <div class="confirmation-page">
    <div class="container">
      <div class="confirmation">
        <div class="confirmation__icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase. Your order has been successfully placed.</p>
        <div class="confirmation__details">
          <p><strong>Order Number:</strong> <span>{{ orderNumber }}</span></p>
          <p><strong>Total:</strong> <span>${{ orderTotal }}</span></p>
        </div>
        <router-link to="/" class="btn btn--primary">Continue Shopping</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const orderNumber = computed(() => {
  return route.query.orderNumber || 'ORD-123456'
})

const orderTotal = computed(() => {
  return route.query.total || '0.00'
})
</script>

<style scoped>
.confirmation {
  text-align: center;
  padding: var(--space-80) var(--space-32);
}

.confirmation__icon {
  font-size: 80px;
  color: var(--color-success);
  margin-bottom: var(--space-32);
}

.confirmation h1 {
  margin-bottom: var(--space-24);
  color: var(--color-success);
}

.confirmation p {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-32);
}

.confirmation__details {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-24);
  margin-bottom: var(--space-32);
  border: 1px solid var(--color-card-border);
}

.confirmation__details p {
  margin-bottom: var(--space-8);
  font-size: var(--font-size-base);
}

.confirmation__details p:last-child {
  margin-bottom: 0;
}
</style>
