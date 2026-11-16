<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add'])

const formatRupiah = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(price)
}
</script>


<template>
  <div class="product-card">

    <div class="product-image" :class="product.color">

      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="fashion-photo"
      />

      <span v-else class="product-icon">
        {{ product.icon }}
      </span>

      <span class="product-gender">
        {{ product.gender }}
      </span>

    </div>

    <div class="product-info">
<RouterLink
  :to="`/product/${product.id}`"
  class="detail-link"
>
  VIEW DETAILS →
</RouterLink>
      <span class="product-category">
        {{ product.category }}
      </span>

      <h3>{{ product.name }}</h3>

      <p>{{ product.description }}</p>

      <div class="product-bottom">
        <strong>{{ formatRupiah(product.price) }}</strong>

        <button @click="emit('add', product)">
          + Keranjang
        </button>
      </div>

    </div>
  </div>
</template>
