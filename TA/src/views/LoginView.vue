<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiRequest } from '../services/api.js'

const router = useRouter()

const email = ref('')
const password = ref('')
const role = ref('pelapor')
const message = ref('')
const loading = ref(false)

async function login() {
  message.value = ''
  loading.value = true

  try {
    const result = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })
message.value = result.message

// Simpan token autentikasi
localStorage.setItem('token', result.token)

// Simpan data pengguna
localStorage.setItem('user', JSON.stringify(result.user))

if (result.user.role === 'petugas') {
    await router.push('/officer')
} else {
    await router.push('/dashboard')
}

  } catch (error) {
    message.value = error.message
  } finally {
    loading.value = false
  }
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

       <button type="submit" class="auth-button" :disabled="loading">
  {{ loading ? 'Memproses...' : 'Login Sekarang' }}
</button>

<p v-if="message">{{ message }}</p>

      </form>

      <p class="auth-footer">
        Belum mempunyai akun?
        <a href="/register">Daftar sekarang</a>
      </p>

    </div>
  </div>
</template>
