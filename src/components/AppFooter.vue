<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <div class="footer__section">
          <h3>TechPro</h3>
          <p>Your trusted partner for premium laptops and accessories.</p>
          <div class="social-links">
            <a href="#" target="_blank" aria-label="Facebook">
              <i class="fab fa-facebook"></i>
            </a>
            <a href="#" target="_blank" aria-label="Twitter">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" target="_blank" aria-label="Instagram">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" target="_blank" aria-label="LinkedIn">
              <i class="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
        
        <div class="footer__section">
          <h4>Categories</h4>
          <ul>
            <li v-for="category in categories" :key="category.id">
              <router-link :to="`/${category.name.toLowerCase().replace(' ', '-')}`">
                {{ category.name }}
              </router-link>
            </li>
          </ul>
        </div>
        
        <div class="footer__section">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
        
        <div class="footer__section">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer__bottom">
        <p>&copy; 2025 TechPro. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()
const categories = computed(() => productsStore.categories)
</script>

<style scoped>
.footer {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  padding: var(--space-64) 0 var(--space-32);
  margin-top: var(--space-80);
}

.footer__content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-32);
  margin-bottom: var(--space-32);
}

.footer__section h3 {
  margin-bottom: var(--space-16);
}

.footer__section h4 {
  margin-bottom: var(--space-16);
}

.footer__section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer__section li {
  margin-bottom: var(--space-8);
}

.footer__section a {
  color: var(--color-text-secondary);
  transition: color var(--duration-fast) var(--ease-standard);
  text-decoration: none;
}

.footer__section a:hover {
  color: var(--color-primary);
}

.social-links {
  display: flex;
  gap: var(--space-12);
  margin-top: var(--space-16);
}

.social-links a {
  width: 40px;
  height: 40px;
  background: var(--color-secondary);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text);
  transition: all var(--duration-fast) var(--ease-standard);
}

.social-links a:hover {
  background: var(--color-primary);
  color: var(--color-white);
}

.footer__bottom {
  text-align: center;
  padding-top: var(--space-32);
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}
</style>
