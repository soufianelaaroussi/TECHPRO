import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ProductList from '../views/ProductList.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Checkout from '../views/Checkout.vue'
import Confirmation from '../views/Confirmation.vue'
import Wishlist from '../views/Wishlist.vue'
import Comparison from '../views/Comparison.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/laptops',
    name: 'Laptops',
    component: ProductList,
    props: { category: 'laptops' }
  },
  {
    path: '/accessories',
    name: 'Accessories',
    component: ProductList,
    props: { category: 'accessories' }
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout
  },
  {
    path: '/confirmation',
    name: 'Confirmation',
    component: Confirmation
  },
  {
    path: '/wishlist',
    name: 'Wishlist',
    component: Wishlist
  },
  {
    path: '/comparison',
    name: 'Comparison',
    component: Comparison
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
