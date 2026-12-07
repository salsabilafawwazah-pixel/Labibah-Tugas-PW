<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

// DATA PEMBELI
const name = ref('')
const phone = ref('')
const address = ref('')
const payment = ref('COD')

// NOMOR WHATSAPP TOKO
// Format: 62 + nomor HP tanpa angka 0 di depan
const nomorToko = '628217124793'

// FORMAT RUPIAH
const rupiah = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value || 0)
}

// PROSES CHECKOUT WHATSAPP
const submitOrder = () => {
  if (!cart.items.length) {
    alert('Keranjang masih kosong!');
    return;
  }

  if (!name.value || !phone.value || !address.value) {
    alert('Mohon lengkapi data pemesanan!');
    return;
  }

  const nomorToko = '628217124793';

  const detailProduk = cart.items.map(item =>
    `${item.name} x${item.quantity} = ${rupiah(item.price * item.quantity)}`
  ).join('\n');

  const pesan = `
HALO GALAXY KULTURE!

Saya ingin memesan:

Nama: ${name.value}
WhatsApp: ${phone.value}
Alamat: ${address.value}
Pembayaran: ${payment.value}

DETAIL PESANAN:
${detailProduk}

TOTAL: ${rupiah(cart.totalPrice)}

Terima kasih!
  `;

  const url = `https://wa.me/${nomorToko}?text=${encodeURIComponent(pesan)}`;

  window.location.href = url;

  // CEK KERANJANG
  if (!cart.items || cart.items.length === 0) {
    alert('Keranjang belanja kamu masih kosong!')
    return
  }

  // CEK FORM
  if (
    !name.value.trim() ||
    !phone.value.trim() ||
    !address.value.trim()
  ) {
    alert('Mohon lengkapi semua data pemesanan!')
    return
  }

  // CEK NOMOR TELEPON
  if (!/^[0-9+\-\s]{9,16}$/.test(phone.value)) {
    alert('Nomor WhatsApp tidak valid!')
    return
  }

  // DETAIL PRODUK
  const detailProduk = cart.items.map((item, index) => {
    return `${index + 1}. ${item.name}
    Jumlah: ${item.quantity}
    Harga: ${rupiah(item.price)}
    Subtotal: ${rupiah(item.price * item.quantity)}`
}).join('\n\n')
  // TOTAL BELANJA
  const total = rupiah(cart.totalPrice)

  // SUSUN PESAN
  const pesan = `
HALO GALAXY KULTURE!

Saya ingin melakukan pemesanan.

DATA PEMBELI
Nama: ${name.value}
WhatsApp: ${phone.value}
Alamat: ${address.value}

DETAIL PESANAN
${detailProduk}

METODE PEMBAYARAN
${payment.value}

TOTAL PEMBAYARAN
${total}

Mohon konfirmasi pesanan saya.

Terima kasih!
GALAXY KULTURE
Fashion Beyond The Universe.
  `.trim()

  // BUAT LINK WHATSAPP
  const url = `https://wa.me/${nomorToko}?text=${encodeURIComponent(pesan)}`

  // BUKA WHATSAPP
  window.location.href = url
}
</script>

<template>
  <main class="checkout-page">

    <div class="checkout-container">

      <div class="heading">
        <span>GALAXY KULTURE / ORDER</span>
        <h1>CHECKOUT</h1>
        <p>Complete your order and express your style.</p>
      </div>

      <div class="checkout-grid">

        <!-- FORM PEMBELI -->
        <section class="form-card">

          <h2>Data Pembeli</h2>

          <label>Nama Lengkap</label>
          <input
            v-model="name"
            type="text"
            placeholder="Masukkan nama lengkap"
          />

          <label>Nomor WhatsApp</label>
          <input
            v-model="phone"
            type="tel"
            placeholder="Contoh: 081234567890"
          />

          <label>Alamat Pengiriman</label>
          <textarea
            v-model="address"
            rows="4"
            placeholder="Masukkan alamat lengkap"
          ></textarea>

          <label>Metode Pembayaran</label>
          <select v-model="payment">
            <option value="COD">COD (Bayar di Tempat)</option>
            <option value="Transfer Bank">Transfer Bank</option>
          </select>

        </section>

        <!-- RINGKASAN PESANAN -->
        <section class="summary-card">

          <h2>Ringkasan Pesanan</h2>

          <div v-if="cart.items.length > 0">

            <div
              v-for="(item, index) in cart.items"
              :key="item.id || index"
              class="product-item"
            >
              <div>
                <h3>{{ item.name }}</h3>
                <p>{{ item.quantity }} barang</p>
              </div>

              <strong>
                {{ rupiah(item.price * item.quantity) }}
              </strong>
            </div>

            <div class="total">
              <span>Total Pembayaran</span>
              <strong>{{ rupiah(cart.totalPrice) }}</strong>
            </div>

          <button
  type="button"
  class="checkout-button"
  @click="submitOrder"
>
  CHECKOUT VIA WHATSAPP
</button>

            <p class="information">
              Pesanan akan dikirim langsung ke WhatsApp toko
              untuk konfirmasi.
            </p>

          </div>

          <div v-else class="empty-cart">
            <h3>Keranjang Masih Kosong</h3>
            <p>Silakan pilih produk terlebih dahulu.</p>
            <RouterLink to="/" class="back-button">
              Kembali Belanja
            </RouterLink>
          </div>

        </section>

      </div>

    </div>

  </main>
</template>

<style scoped>
.checkout-page {
  min-height: 100vh;
  padding: 55px 20px;
  background: linear-gradient(135deg, #080d24, #152d69, #263f91);
  color: white;
}

.checkout-container {
  max-width: 1050px;
  margin: auto;
}

.heading {
  margin-bottom: 35px;
}

.heading span {
  color: #a9c5ff;
  letter-spacing: 3px;
  font-size: 12px;
  font-weight: bold;
}

.heading h1 {
  font-size: 42px;
  margin: 12px 0;
  font-weight: 900;
}

.heading p {
  color: #d0dcff;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
}

.form-card,
.summary-card {
  background: rgba(255, 255, 255, 0.97);
  color: #14234c;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.form-card h2,
.summary-card h2 {
  margin-top: 0;
  margin-bottom: 25px;
  font-size: 22px;
}

.form-card label {
  display: block;
  font-weight: bold;
  margin: 17px 0 8px;
}

.form-card input,
.form-card textarea,
.form-card select {
  width: 100%;
  box-sizing: border-box;
  padding: 13px;
  border: 1px solid #d5dced;
  border-radius: 10px;
  font-size: 14px;
  color: #14234c;
  background: #f8faff;
  outline: none;
}

.form-card input:focus,
.form-card textarea:focus,
.form-card select:focus {
  border-color: #4169e1;
}

.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 15px 0;
  border-bottom: 1px solid #e5eaf4;
}

.product-item h3 {
  font-size: 15px;
  margin: 0 0 5px;
}

.product-item p {
  font-size: 13px;
  color: #71809e;
  margin: 0;
}

.product-item strong {
  font-size: 13px;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 25px 0;
  padding-top: 20px;
  border-top: 2px solid #dce4f5;
  gap: 10px;
}

.total strong {
  color: #244cba;
  font-size: 19px;
}

.checkout-button {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 12px;
  background: #20b96b;
  color: white;
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
  transition: 0.3s;
}

.checkout-button:hover {
  background: #128c4d;
  transform: translateY(-2px);
}

.information {
  font-size: 12px;
  color: #71809e;
  text-align: center;
  line-height: 1.6;
  margin-top: 15px;
}

.empty-cart {
  text-align: center;
  padding: 25px 0;
}

.empty-cart p {
  color: #71809e;
}

.back-button {
  display: inline-block;
  background: #244cba;
  color: white;
  padding: 12px 20px;
  border-radius: 10px;
  text-decoration: none;
  margin-top: 15px;
}

@media (max-width: 700px) {
  .checkout-grid {
    grid-template-columns: 1fr;
  }

  .heading h1 {
    font-size: 32px;
  }

  .form-card,
  .summary-card {
    padding: 22px;
  }
}
</style>