<template>
  <div class="product-list">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">Home</router-link>
        <span class="breadcrumb-separator">/</span>
        <span>{{ categoryTitle }}</span>
      </div>
      
      <div class="product-listing">
        <aside class="filters" :class="{ show: showFilters }">
          <h3>Filters</h3>
          <div class="filter-group">
            <h4>Price Range</h4>
            <div class="price-range">
              <input 
                type="range" 
                v-model="filters.minPrice"
                min="0" 
                max="3000" 
                @input="updateFilters"
              >
              <input 
                type="range" 
                v-model="filters.maxPrice"
                min="0" 
                max="3000" 
                @input="updateFilters"
              >
              <div class="price-display">
                <span>${{ filters.minPrice }}</span> - <span>${{ filters.maxPrice }}</span>
              </div>
            </div>
          </div>
          
          <div class="filter-group">
            <h4>Brand</h4>
            <div>
              <label 
                v-for="brand in availableBrands" 
                :key="brand"
                class="filter-option"
              >
                <input 
                  type="checkbox" 
                  :value="brand"
                  v-model="filters.brands"
                  @change="updateFilters"
                >
                <span>{{ brand }}</span>
              </label>
            </div>
          </div>
          
          <div class="filter-group">
            <h4>Rating</h4>
            <div>
              <label class="filter-option">
                <input 
                  type="radio" 
                  name="rating" 
                  value="0"
                  v-model="filters.minRating"
                  @change="updateFilters"
                >
                <span>All Ratings</span>
              </label>
              <label class="filter-option">
                <input 
                  type="radio" 
                  name="rating" 
                  value="4"
                  v-model="filters.minRating"
                  @change="updateFilters"
                >
                <span>4+ Stars</span>
              </label>
              <label class="filter-option">
                <input 
                  type="radio" 
                  name="rating" 
                  value="4.5"
                  v-model="filters.minRating"
                  @change="updateFilters"
                >
                <span>4.5+ Stars</span>
              </label>
            </div>
          </div>
        </aside>
        
        <div class="products-content">
          <div class="products-header">
            <h1>{{ categoryTitle }}</h1>
            <div class="products-controls">
              <select v-model="sortBy" @change="updateSort">
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="newest">Newest</option>
              </select>
              <button class="filter-toggle" @click="toggleFilters">
                <i class="fas fa-filter"></i> Filters
              </button>
            </div>
          </div>
          
          <div class="products__grid">
            <div v-if="isLoading" class="loading-state">
              <i class="fas fa-spinner fa-spin"></i>
              <p>Loading products...</p>
            </div>
            <ProductCard 
              v-else
              v-for="product in filteredProducts" 
              :key="product.id"
              :product="product"
            />
            <div v-if="!isLoading && filteredProducts.length === 0" class="no-products">
              <p>No products found matching your criteria.</p>
            </div>
          </div>
          
          <div v-if="pagination && pagination.totalPages > 1" class="pagination">
            <button 
              :disabled="!pagination.hasPrev"
              @click="goToPage(currentPage - 1)"
            >
              Previous
            </button>
            <button 
              v-for="page in visiblePages" 
              :key="page"
              :class="{ active: page === currentPage }"
              @click="goToPage(page)"
            >
              {{ page }}
            </button>
            <button 
              :disabled="!pagination.hasNext"
              @click="goToPage(currentPage + 1)"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import ProductCard from '../components/ProductCard.vue'

const props = defineProps({
  category: {
    type: String,
    required: true
  }
})

const productsStore = useProductsStore()

const showFilters = ref(false)
const currentPage = ref(1)
const itemsPerPage = 12
const isLoading = ref(false)
const pagination = ref(null)

const filters = ref({
  minPrice: 0,
  maxPrice: 3000,
  brands: [],
  minRating: 0
})

const sortBy = ref('name')
const products = ref([])

const categoryTitle = computed(() => {
  return props.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())
})

const availableBrands = computed(() => {
  return [...new Set(products.value.map(p => p.brand))]
})

const filteredProducts = computed(() => {
  let filtered = products.value
  filtered = productsStore.filterProducts(filtered, filters.value)
  return productsStore.sortProducts(filtered, sortBy.value)
})

const loadProducts = async () => {
  isLoading.value = true
  try {
    const params = {
      category: props.category,
      page: currentPage.value,
      limit: itemsPerPage,
      sort: sortBy.value
    }
    
    const result = await productsStore.fetchProducts(params)
    products.value = result.products
    pagination.value = result.pagination
  } catch (error) {
    console.error('Failed to load products:', error)
  } finally {
    isLoading.value = false
  }
}

const updateFilters = () => {
  currentPage.value = 1
  loadProducts()
}

const updateSort = () => {
  currentPage.value = 1
  loadProducts()
}

const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

const goToPage = (page) => {
  if (page !== '...' && page >= 1 && page <= pagination.value?.totalPages) {
    currentPage.value = page
    loadProducts()
  }
}

const visiblePages = computed(() => {
  if (!pagination.value) return []
  
  const pages = []
  const total = pagination.value.totalPages
  const current = pagination.value.page
  
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - current) <= 2) {
      pages.push(i)
    } else if (i === current - 3 || i === current + 3) {
      pages.push('...')
    }
  }
  
  return pages
})

watch(() => props.category, () => {
  currentPage.value = 1
  filters.value = {
    minPrice: 0,
    maxPrice: 3000,
    brands: [],
    minRating: 0
  }
  loadProducts()
})

onMounted(() => {
  loadProducts()
})
</script>

<style scoped>
.product-listing {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: var(--space-32);
  margin-top: var(--space-24);
}

.filters {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-24);
  border: 1px solid var(--color-card-border);
  height: fit-content;
}

.filters h3 {
  margin-bottom: var(--space-24);
  padding-bottom: var(--space-12);
  border-bottom: 1px solid var(--color-border);
}

.filter-group {
  margin-bottom: var(--space-24);
}

.filter-group h4 {
  margin-bottom: var(--space-12);
  font-size: var(--font-size-base);
}

.price-range {
  margin-bottom: var(--space-16);
}

.price-range input[type="range"] {
  width: 100%;
  margin-bottom: var(--space-8);
}

.price-display {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  text-align: center;
}

.filter-option {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin-bottom: var(--space-8);
  cursor: pointer;
}

.products-content {
  min-height: 400px;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-32);
}

.products-controls {
  display: flex;
  gap: var(--space-16);
  align-items: center;
}

.filter-toggle {
  display: none;
  background: var(--color-secondary);
  border: none;
  padding: var(--space-8) var(--space-16);
  border-radius: var(--radius-base);
  cursor: pointer;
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

.products__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-24);
}

.no-products {
  grid-column: 1 / -1;
  text-align: center;
  padding: var(--space-48);
  color: var(--color-text-secondary);
}

.loading-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: var(--space-48);
  color: var(--color-text-secondary);
}

.loading-state i {
  font-size: 2rem;
  margin-bottom: var(--space-16);
  color: var(--color-primary);
}

.pagination {
  display: flex;
  justify-content: center;
  gap: var(--space-8);
  margin-top: var(--space-32);
}

.pagination button {
  padding: var(--space-8) var(--space-12);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
  border-radius: var(--radius-base);
  transition: all 0.15s ease;
}

.pagination button:hover {
  background: var(--color-secondary);
}

.pagination button.active {
  background: var(--color-primary);
  color: var(--color-white);
  border-color: var(--color-primary);
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 1024px) {
  .product-listing {
    grid-template-columns: 1fr;
  }
  
  .filters {
    display: none;
  }
  
  .filters.show {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1000;
    overflow-y: auto;
    margin: var(--space-16);
    box-shadow: var(--shadow-xl);
  }
  
  .filter-toggle {
    display: block;
  }
}

@media (max-width: 768px) {
  .products__grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}
</style>
