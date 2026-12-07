
<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const role = ref('pelapor')

function login() {
  alert('Login akan dihubungkan ke database pada tahap berikutnya.')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">

      <a href="/" class="back-link">
        ← Kembali ke Beranda
      </a>

      <div class="auth-logo">IR</div>

      <h1>Selamat Datang</h1>

      <p class="auth-description">
        Masuk ke akun Integrity Report Anda.
      </p>

      <form @submit.prevent="login">

        <label>Masuk Sebagai</label>

        <select v-model="role">
          <option value="pelapor">Pelapor</option>
          <option value="petugas">Petugas</option>
        </select>

        <label>Email</label>

        <input
          v-model="email"
          type="email"
          placeholder="Masukkan email"
          required
        />

        <label>Password</label>

        <input
          v-model="password"
          type="password"
          placeholder="Masukkan password"
          required
        />

        <button type="submit" class="auth-button">
          Login Sekarang
        </button>

      </form>

      <p class="auth-footer">
        Belum mempunyai akun?
        <a href="/register">Daftar sekarang</a>
      </p>

    </div>
  </div>
</template>
