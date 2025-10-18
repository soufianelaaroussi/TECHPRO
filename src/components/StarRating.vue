<template>
  <div class="rating-stars">
    <i 
      v-for="star in 5" 
      :key="star"
      class="star"
      :class="getStarClass(star)"
    ></i>
  </div>
</template>

<script setup>
const props = defineProps({
  rating: {
    type: Number,
    required: true
  }
})

const getStarClass = (star) => {
  if (star <= props.rating) {
    return 'fas fa-star'
  } else if (star - 0.5 <= props.rating) {
    return 'fas fa-star-half-alt'
  } else {
    return 'far fa-star empty'
  }
}
</script>

<style scoped>
.rating-stars {
  display: flex;
  gap: var(--space-2);
}

.star {
  color: #fbbf24;
  font-size: var(--font-size-sm);
}

.star.empty {
  color: var(--color-border);
}
</style>
