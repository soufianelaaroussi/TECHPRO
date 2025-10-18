<template>
  <button 
    class="comparison-btn"
    :class="{ 'comparison-btn--active': isInComparison }"
    @click="toggleComparison"
    :title="isInComparison ? 'Remove from comparison' : 'Add to comparison'"
    :disabled="!canAddMore && !isInComparison"
  >
    <i class="fas fa-balance-scale"></i>
    <span v-if="!isInComparison && !canAddMore" class="comparison-btn__limit">
      Max {{ comparisonStore.maxItems }}
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useComparisonStore } from '../stores/comparison'
import { useNotifications } from '../composables/useNotifications'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const comparisonStore = useComparisonStore()
const { success, warning, info } = useNotifications()

const isInComparison = computed(() => comparisonStore.isInComparison(props.product.id))
const canAddMore = computed(() => comparisonStore.canAddMore)

const toggleComparison = () => {
  const result = comparisonStore.toggleComparison(props.product)
  
  if (result.success) {
    if (isInComparison.value) {
      info(result.message, 'Removed from Comparison')
    } else {
      success(result.message, 'Added to Comparison')
    }
  } else {
    warning(result.message, 'Comparison Limit')
  }
}
</script>

<style scoped>
.comparison-btn {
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
  position: relative;
}

.comparison-btn:hover:not(:disabled) {
  background: rgba(var(--color-primary-blue-rgb), 0.1);
  color: var(--color-primary);
  transform: scale(1.1);
}

.comparison-btn--active {
  color: var(--color-primary);
  background: rgba(var(--color-primary-blue-rgb), 0.1);
}

.comparison-btn--active:hover {
  background: rgba(var(--color-primary-blue-rgb), 0.2);
}

.comparison-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.comparison-btn i {
  font-size: var(--font-size-lg);
}

.comparison-btn__limit {
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--color-warning);
  color: var(--color-white);
  border-radius: var(--radius-full);
  padding: var(--space-1) var(--space-4);
  font-size: 8px;
  font-weight: var(--font-weight-bold);
  white-space: nowrap;
}
</style>
