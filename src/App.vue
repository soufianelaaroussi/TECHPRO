<template>
  <div id="app">
    <!-- Header Component -->
    <AppHeader />
    
    <!-- Main Content -->
    <main class="main">
      <router-view />
    </main>
    
    <!-- Shopping Cart Sidebar -->
    <CartSidebar />
    
    <!-- Cart Overlay -->
    <div 
      class="cart-overlay" 
      :class="{ active: cartStore.isCartOpen }"
      @click="cartStore.closeCart"
    ></div>
    
    <!-- Loading Spinner -->
    <div v-if="isLoading" class="loading-spinner">
      <i class="fas fa-spinner fa-spin"></i>
    </div>
    
    <!-- Footer -->
    <AppFooter />
    
    <!-- Notifications -->
    <NotificationContainer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useCartStore } from './stores/cart'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import CartSidebar from './components/CartSidebar.vue'
import NotificationContainer from './components/NotificationContainer.vue'

const cartStore = useCartStore()
const isLoading = ref(false)

onMounted(() => {
  // Initialize app
  console.log('TechTools Pro Vue App initialized')
})
</script>

<style scoped>
.main {
  min-height: calc(100vh - 200px);
}

.loading-spinner {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 2rem;
  color: var(--color-primary);
  z-index: 10000;
}

.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s ease;
}

.cart-overlay.active {
  opacity: 1;
  visibility: visible;
}
</style>
