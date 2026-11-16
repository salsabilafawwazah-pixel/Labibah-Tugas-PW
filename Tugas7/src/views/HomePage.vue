
<script setup>
import { ref, computed } from 'vue'
import { products } from '../data/products'
import { useCartStore } from '../stores/cart'
import ProductCard from '../components/ProductCard.vue'

const cart = useCartStore()

const selectedGender = ref('All')

const filteredProducts = computed(() => {
  if (selectedGender.value === 'All') {
    return products
  }

  return products.filter(
    product => product.gender === selectedGender.value
  )
})
</script>


<template>
  <main>

    <!-- HERO BANNER -->
    <section class="hero">
      <div class="hero-content">
        <span class="hero-label">
          ✦ NEW COLLECTION 2026
        </span>

        <h1>
          FASHION BEYOND
          <span>THE UNIVERSE</span>
        </h1>

        <p>
          Temukan gaya terbaikmu bersama Galaxy Kulture.
          Fashion kekinian untuk perempuan dan laki-laki
          yang berani tampil berbeda.
        </p>

        <a href="#products" class="hero-button">
          SHOP NOW →
        </a>
      </div>

<div class="filter-buttons">

  <button
    :class="{ active: selectedGender === 'All' }"
    @click="selectedGender = 'All'"
  >
    ALL COLLECTION
  </button>

  <button
    :class="{ active: selectedGender === 'Women' }"
    @click="selectedGender = 'Women'"
  >
    ✦ WOMEN
  </button>

  <button
    :class="{ active: selectedGender === 'Men' }"
    @click="selectedGender = 'Men'"
  >
    ✦ MEN
  </button>

</div>

      <div class="hero-decoration">
        <div class="galaxy-circle">✦</div>
        <span>GK.</span>
      </div>
    </section>

    <!-- CATEGORY -->
    <section class="category-section">
      <div class="section-heading">
        <span>FIND YOUR STYLE</span>
        <h2>SHOP BY CATEGORY</h2>
      </div>

      <div class="category-grid">
        <a href="#products" class="category-card women">
          <div class="category-overlay">
            <span>01 / WOMEN</span>
            <h2>WOMEN'S<br>COLLECTION</h2>
            <p>Discover your beauty →</p>
          </div>
        </a>

        <a href="#products" class="category-card men">
          <div class="category-overlay">
            <span>02 / MEN</span>
            <h2>MEN'S<br>COLLECTION</h2>
            <p>Own your style →</p>
          </div>
        </a>
      </div>
    </section>

    <!-- PRODUCT CATALOG -->
    <section id="products" class="products-section">
      <div class="section-heading">
        <span>THE LATEST DROP</span>
        <h2>OUR COLLECTION</h2>
        <p>Upgrade your outfit, express yourself.</p>
      </div>

      <div class="product-grid">
        <ProductCard
         v-for="product in products" 
          :key="product.id"
          :product="product"
          @add="cart.addToCart"
        />
      </div>
    </section>

  </main>
</template>
