
<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const product = computed(() => {
  return products.find(
    item => item.id === Number(route.params.id)
  )
})

const rupiah = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(price)
}

const addProduct = () => {
  if (!product.value) return

  cart.addToCart(product.value)
  router.push('/cart')
}
</script>

<template>
  <main class="detail-page">

    <div v-if="product" class="detail-content">

      <div class="detail-image">
        <img :src="product.image" :alt="product.name">
      </div>

      <div class="detail-info">
        <span class="detail-label">
          GALAXY KULTURE COLLECTION
        </span>

        <h1>{{ product.name }}</h1>

        <span class="detail-category">
          {{ product.gender }} / {{ product.category }}
        </span>

        <h2>{{ rupiah(product.price) }}</h2>

        <p>{{ product.description }}</p>

        <div class="detail-note">
          ✦ Premium Fashion Collection
          <br>
          ✦ Stylish Everyday Outfit
          <br>
          ✦ Galaxy Kulture Exclusive Style
        </div>

        <button class="detail-add" @click="addProduct">
          ADD TO BAG →
        </button>

        <button class="detail-back" @click="router.push('/')">
          ← BACK TO COLLECTION
        </button>
      </div>

    </div>

    <div v-else class="empty-cart">
      <h2>PRODUCT NOT FOUND</h2>
      <RouterLink to="/">Back to Home</RouterLink>
    </div>

  </main>
</template>
