<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero__content">
          <h2 class="hero__title">Premium Laptops &amp; Essential Accessories</h2>
          <p class="hero__subtitle">Discover cutting-edge laptops and the accessories that power your workflow</p>
          <div class="hero__cta-group">
            <router-link to="/laptops" class="btn btn--primary hero__cta">
              Shop Laptops
            </router-link>
            <router-link to="/accessories" class="btn btn--outline hero__cta">
              Shop Accessories
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title">Shop by Category</h2>
        <div class="categories__grid">
          <div 
            v-for="category in categories" 
            :key="category.id"
            class="category-card"
            @click="goToCategory(category)"
          >
            <div class="category-card__icon">{{ category.icon }}</div>
            <h3 class="category-card__title">{{ category.name }}</h3>
            <p class="category-card__description">{{ category.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="container">
        <h2 class="section-title">Featured Products</h2>
        <div class="products__grid">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- Trust Badges -->
    <section class="trust-badges">
      <div class="container">
        <div class="trust-badges__grid">
          <div 
            v-for="feature in features" 
            :key="feature.title"
            class="trust-badge"
          >
            <div class="trust-badge__icon">{{ feature.icon }}</div>
            <div class="trust-badge__content">
              <h4>{{ feature.title }}</h4>
              <p>{{ feature.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter__content">
          <h2>Stay Updated</h2>
          <p>Get the latest deals and product updates delivered to your inbox</p>
          <form class="newsletter__form" @submit.prevent="subscribeNewsletter">
            <input 
              type="email" 
              v-model="email"
              placeholder="Enter your email" 
              required
            >
            <button type="submit" class="btn btn--primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const productsStore = useProductsStore()
const email = ref('')

const categories = computed(() => productsStore.categories)
const features = computed(() => productsStore.features)
const featuredProducts = computed(() => productsStore.products.slice(0, 4))

const goToCategory = (category) => {
  const route = category.name.toLowerCase().replace(' ', '-')
  router.push(`/${route}`)
}

const subscribeNewsletter = () => {
  if (email.value) {
    // In a real app, you'd send this to your backend
    alert(`Thank you for subscribing with ${email.value}!`)
    email.value = ''
  }
}

onMounted(() => {
  productsStore.init()
})
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, rgba(var(--color-primary-blue-rgb), 0.1) 0%, rgba(var(--color-teal-500-rgb), 0.1) 100%);
  padding: var(--space-80) 0;
  text-align: center;
}

.hero__title {
  font-size: clamp(var(--font-size-3xl), 5vw, 48px);
  margin-bottom: var(--space-24);
  font-weight: var(--font-weight-bold);
}

.hero__subtitle {
  font-size: var(--font-size-xl);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-32);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero__cta {
  padding: var(--space-16) var(--space-32);
  font-size: var(--font-size-lg);
}

.section-title {
  text-align: center;
  margin-bottom: var(--space-48);
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
}

.categories {
  padding: var(--space-80) 0;
}

.categories__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-32);
}

.category-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-32);
  text-align: center;
  border: 1px solid var(--color-card-border);
  transition: all 0.25s ease;
  cursor: pointer;
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.category-card__icon {
  font-size: 48px;
  margin-bottom: var(--space-16);
  color: var(--color-primary);
}

.category-card__title {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-8);
  font-weight: var(--font-weight-semibold);
}

.category-card__description {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
}

.featured-products {
  padding: var(--space-80) 0;
  background: var(--color-bg-1);
}

.products__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-24);
}

.trust-badges {
  padding: var(--space-80) 0;
}

.trust-badges__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-32);
}

.trust-badge {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-24);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-card-border);
}

.trust-badge__icon {
  font-size: 32px;
  color: var(--color-primary);
}

.trust-badge__content h4 {
  margin-bottom: var(--space-4);
  font-size: var(--font-size-lg);
}

.trust-badge__content p {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin: 0;
}

.newsletter {
  padding: var(--space-80) 0;
  background: var(--color-bg-3);
  text-align: center;
}

.newsletter__content h2 {
  margin-bottom: var(--space-16);
}

.newsletter__content p {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-32);
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.newsletter__form {
  display: flex;
  gap: var(--space-12);
  max-width: 400px;
  margin: 0 auto;
}

.newsletter__form input {
  flex: 1;
  padding: var(--space-12) var(--space-16);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-base);
  font-size: var(--font-size-base);
}

@media (max-width: 768px) {
  .categories__grid {
    grid-template-columns: 1fr;
  }
  
  .products__grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
  
  .trust-badges__grid {
    grid-template-columns: 1fr;
  }
  
  .newsletter__form {
    flex-direction: column;
  }
}
</style>
