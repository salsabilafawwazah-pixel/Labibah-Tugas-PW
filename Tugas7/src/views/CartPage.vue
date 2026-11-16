
<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const rupiah = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value)
}
</script>

<template>
  <main class="cart-page">

    <div class="cart-heading">
      <span>YOUR SHOPPING BAG</span>
      <h1>MY <strong>CART</strong></h1>
      <p>Produk pilihan terbaikmu.</p>
    </div>

    <div v-if="cart.items.length > 0" class="cart-content">

      <div class="cart-list">

        <div
          v-for="item in cart.items"
          :key="item.id"
          class="cart-item"
        >
          <div class="cart-product-icon">
            {{ item.icon }}
          </div>

          <div class="cart-product-info">
            <span>{{ item.gender }} / {{ item.category }}</span>
            <h3>{{ item.name }}</h3>
            <strong>{{ rupiah(item.price) }}</strong>
          </div>

          <div class="quantity">
            <button @click="cart.decrease(item.id)">−</button>

            <span>{{ item.quantity }}</span>

            <button @click="cart.increase(item.id)">+</button>
          </div>

          <button
            class="delete-button"
            @click="cart.removeFromCart(item.id)"
          >
            ×
          </button>

        </div>

      </div>

      <div class="cart-summary">
        <h2>ORDER SUMMARY</h2>

        <div class="summary-row">
          <span>Total Items</span>
          <strong>{{ cart.totalItems }}</strong>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <strong>FREE</strong>
        </div>

        <div class="summary-total">
          <span>TOTAL</span>
          <strong>{{ rupiah(cart.totalPrice) }}</strong>
        </div>

        <button
          class="checkout-button"
          @click="alert('Terima kasih sudah berbelanja di Galaxy Kulture!')"
        >
          CHECKOUT →
        </button>

      </div>

    </div>

    <div v-else class="empty-cart">
      <div>🛍️</div>
      <h2>YOUR BAG IS EMPTY</h2>
      <p>Belum ada produk yang kamu pilih.</p>

      <RouterLink to="/" class="back-shop">
        START SHOPPING →
      </RouterLink>
    </div>

  </main>
</template>
