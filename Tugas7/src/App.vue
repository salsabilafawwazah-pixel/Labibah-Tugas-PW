
<script setup>
import { useCartStore } from './stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="galaxy-app">

    <!-- NAVBAR -->
    <header class="navbar">

      <RouterLink to="/" class="logo">
        <span class="logo-icon">✦</span>
        GALAXY <span>KULTURE</span>
      </RouterLink>

      <nav class="nav-menu">
        <RouterLink to="/">HOME</RouterLink>
        <a href="/#products">COLLECTION</a>
        <RouterLink to="/cart">SHOPPING BAG</RouterLink>
      </nav>

      <RouterLink to="/cart" class="cart-button">
        🛍 BAG
        <span>{{ cart.totalItems }}</span>
      </RouterLink>

    </header>

    <!-- PAGE CONTENT -->
    <RouterView />

    <!-- FOOTER -->
    <footer class="footer">
      <h2>GALAXY <span>KULTURE</span></h2>
      <p>Fashion Beyond The Universe.</p>
      <div class="footer-line"></div>
      <small>© 2026 GALAXY KULTURE. ALL RIGHTS RESERVED.</small>
    </footer>

  </div>
</template>
