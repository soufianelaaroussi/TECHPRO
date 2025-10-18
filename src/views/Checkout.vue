<template>
  <div class="checkout-page">
    <div class="container">
      <h1>Checkout</h1>
      
      <div v-if="cartStore.items.length > 0" class="checkout-content">
        <div class="checkout-form">
          <div v-if="errors.length > 0" class="error-messages">
            <div v-for="error in errors" :key="error" class="error-message">
              {{ error }}
            </div>
          </div>
          
          <form @submit.prevent="processOrder">
            <div class="checkout-step">
              <h3>Shipping Information</h3>
              <div class="form-group">
                <label for="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  v-model="formData.firstName"
                  required
                >
              </div>
              <div class="form-group">
                <label for="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  v-model="formData.lastName"
                  required
                >
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  v-model="formData.email"
                  required
                >
              </div>
              <div class="form-group">
                <label for="address">Address</label>
                <input 
                  type="text" 
                  id="address" 
                  v-model="formData.address"
                  required
                >
              </div>
              <div class="form-group">
                <label for="city">City</label>
                <input 
                  type="text" 
                  id="city" 
                  v-model="formData.city"
                  required
                >
              </div>
              <div class="form-group">
                <label for="phone">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="formData.phone"
                  placeholder="(555) 123-4567"
                >
              </div>
            </div>
            
            <div class="checkout-step">
              <h3>Payment Information</h3>
              <div class="payment-methods">
                <label class="payment-method">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="credit" 
                    v-model="formData.paymentMethod"
                  >
                  <span>Credit Card</span>
                </label>
                <label class="payment-method">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="paypal" 
                    v-model="formData.paymentMethod"
                  >
                  <span>PayPal</span>
                </label>
              </div>
              
              <div v-if="formData.paymentMethod === 'credit'" class="credit-card-fields">
                <div class="form-group">
                  <label for="cardNumber">Card Number</label>
                  <input 
                    type="text" 
                    id="cardNumber" 
                    v-model="formData.cardNumber"
                    placeholder="1234 5678 9012 3456" 
                    required
                  >
                </div>
                <div class="form-group">
                  <label for="expiryDate">Expiry Date</label>
                  <input 
                    type="text" 
                    id="expiryDate" 
                    v-model="formData.expiryDate"
                    placeholder="MM/YY" 
                    required
                  >
                </div>
                <div class="form-group">
                  <label for="cvv">CVV</label>
                  <input 
                    type="text" 
                    id="cvv" 
                    v-model="formData.cvv"
                    placeholder="123" 
                    required
                  >
                </div>
              </div>
            </div>
            
            <button type="submit" class="btn btn--primary btn--full-width" :disabled="isLoading">
              {{ isLoading ? 'Processing...' : 'Place Order' }}
            </button>
          </form>
        </div>
        
        <div class="order-summary">
          <h3>Order Summary</h3>
          <div class="checkout-items">
            <div 
              v-for="item in cartStore.items" 
              :key="item.id"
              class="checkout-item"
            >
              <span>{{ item.name }} (x{{ item.quantity }})</span>
              <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="order-totals">
            <div class="total-line">
              <span>Subtotal:</span>
              <span>${{ cartStore.total.toFixed(2) }}</span>
            </div>
            <div class="total-line">
              <span>Shipping:</span>
              <span>{{ shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}` }}</span>
            </div>
            <div class="total-line">
              <span>Tax:</span>
              <span>${{ tax.toFixed(2) }}</span>
            </div>
            <div class="total-line total-line--final">
              <span>Total:</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some products to your cart before checking out.</p>
        <router-link to="/" class="btn btn--primary">Continue Shopping</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  address: '',
  city: '',
  zipCode: '',
  phone: '',
  paymentMethod: 'credit_card',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
})

const isLoading = ref(false)
const errors = ref([])

const shipping = computed(() => {
  return cartStore.total >= 99 ? 0 : 9.99
})

const tax = computed(() => {
  return Math.round(cartStore.total * 0.08 * 100) / 100 // 8% tax
})

const total = computed(() => {
  return cartStore.total + shipping.value + tax.value
})

const processOrder = async () => {
  isLoading.value = true
  errors.value = []
  
  try {
    const orderData = {
      customer_name: `${formData.value.firstName} ${formData.value.lastName}`,
      customer_email: formData.value.email,
      customer_phone: formData.value.phone,
      shipping_address: `${formData.value.address}, ${formData.value.city}, ${formData.value.zipCode}`,
      items: cartStore.items,
      total: cartStore.total,
      payment_method: formData.value.paymentMethod
    }
    
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    })
    
    const result = await response.json()
    
    if (!response.ok) {
      if (result.details) {
        errors.value = result.details
      } else {
        errors.value = [result.error || 'Failed to process order']
      }
      return
    }
    
    // Clear cart
    cartStore.clear()
    
    // Navigate to confirmation page
    router.push({
      name: 'Confirmation',
      query: { 
        orderNumber: result.order.order_number,
        total: result.order.total.toFixed(2)
      }
    })
    
  } catch (error) {
    console.error('Order processing error:', error)
    errors.value = ['Network error. Please try again.']
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  // Redirect to home if cart is empty
  if (cartStore.items.length === 0) {
    router.push('/')
  }
})
</script>

<style scoped>
.checkout-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-48);
  margin-top: var(--space-32);
}

.checkout-form {
  background: var(--color-surface);
  padding: var(--space-32);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-card-border);
}

.checkout-step {
  margin-bottom: var(--space-32);
  padding-bottom: var(--space-24);
  border-bottom: 1px solid var(--color-border);
}

.checkout-step:last-child {
  border-bottom: none;
}

.checkout-step h3 {
  margin-bottom: var(--space-24);
}

.form-group {
  margin-bottom: var(--space-16);
}

.form-group label {
  display: block;
  margin-bottom: var(--space-8);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-sm);
}

.form-group input {
  width: 100%;
  padding: var(--space-12) var(--space-16);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  font-size: var(--font-size-base);
}

.payment-methods {
  display: flex;
  gap: var(--space-16);
  margin-bottom: var(--space-24);
}

.payment-method {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-12) var(--space-16);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.payment-method:has(input:checked) {
  border-color: var(--color-primary);
  background: rgba(var(--color-primary-blue-rgb), 0.05);
}

.order-summary {
  background: var(--color-surface);
  padding: var(--space-32);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-card-border);
  height: fit-content;
}

.order-summary h3 {
  margin-bottom: var(--space-24);
  padding-bottom: var(--space-16);
  border-bottom: 1px solid var(--color-border);
}

.checkout-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-12) 0;
  border-bottom: 1px solid var(--color-card-border);
}

.checkout-item:last-child {
  border-bottom: none;
}

.order-totals {
  margin-top: var(--space-24);
  padding-top: var(--space-24);
  border-top: 1px solid var(--color-border);
}

.total-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--space-8);
}

.total-line--final {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
  padding-top: var(--space-12);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-12);
}

.empty-cart {
  text-align: center;
  padding: var(--space-80) var(--space-32);
}

.empty-cart h2 {
  margin-bottom: var(--space-16);
  color: var(--color-error);
}

.empty-cart p {
  margin-bottom: var(--space-32);
  color: var(--color-text-secondary);
}

.error-messages {
  margin-bottom: var(--space-24);
  padding: var(--space-16);
  background: rgba(var(--color-error-rgb), 0.1);
  border: 1px solid var(--color-error);
  border-radius: var(--radius-base);
}

.error-message {
  color: var(--color-error);
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-4);
}

.error-message:last-child {
  margin-bottom: 0;
}

@media (max-width: 1024px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
}
</style>
