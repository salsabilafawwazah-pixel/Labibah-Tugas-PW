
<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const password = ref('')

function register() {
  alert('Registrasi akan dihubungkan ke database pada tahap berikutnya.')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">

      <a href="/" class="back-link">
        ← Kembali ke Beranda
      </a>

      <div class="auth-logo">IR</div>

      <h1>Buat Akun</h1>

      <p class="auth-description">
        Daftar untuk menggunakan Integrity Report.
      </p>

      <form @submit.prevent="register">

        <label>Nama Lengkap</label>

        <input
          v-model="name"
          type="text"
          placeholder="Masukkan nama lengkap"
          required
        />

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
          minlength="8"
          placeholder="Minimal 8 karakter"
          required
        />

        <button type="submit" class="auth-button">
          Daftar Sekarang
        </button>

      </form>

      <p class="auth-footer">
        Sudah mempunyai akun?
        <a href="/login">Login di sini</a>
      </p>

    </div>
  </div>
</template>
