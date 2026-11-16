
import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './views/HomePage.vue'
import CartPage from './views/CartPage.vue'
import DetailPage from './views/DetailPage.vue'
import CheckoutPage from './views/CheckoutPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage
  },
  {
    path: '/product/:id',
    name: 'detail',
    component: DetailPage
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: CheckoutPage
  }
]


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

