<template>
  <button 
    class="wishlist-btn"
    :class="{ 'wishlist-btn--active': isInWishlist }"
    @click="toggleWishlist"
    :title="isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
  >
    <i :class="isInWishlist ? 'fas fa-heart' : 'far fa-heart'"></i>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useWishlistStore } from '../stores/wishlist'
import { useNotifications } from '../composables/useNotifications'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const wishlistStore = useWishlistStore()
const { success, info } = useNotifications()

const isInWishlist = computed(() => wishlistStore.isInWishlist(props.product.id))

const toggleWishlist = () => {
  const wasAdded = wishlistStore.toggleWishlist(props.product)
  if (wasAdded) {
    success(`${props.product.name} added to wishlist!`, 'Added to Wishlist')
  } else {
    info(`${props.product.name} removed from wishlist`, 'Removed from Wishlist')
  }
}
</script>

<style scoped>
.wishlist-btn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  cursor: pointer;
  padding: var(--space-8);
  border-radius: var(--radius-full);
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
}

.wishlist-btn:hover {
  background: rgba(var(--color-error-rgb), 0.1);
  color: var(--color-error);
  transform: scale(1.1);
}

.wishlist-btn--active {
  color: var(--color-error);
  background: rgba(var(--color-error-rgb), 0.1);
}

.wishlist-btn--active:hover {
  background: rgba(var(--color-error-rgb), 0.2);
}

.wishlist-btn i {
  font-size: var(--font-size-lg);
}
</style>
