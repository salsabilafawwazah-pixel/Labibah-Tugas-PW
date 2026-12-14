<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiRequest } from '../services/api.js'

const router = useRouter()

const name = ref('')
const title = ref('')
const category = ref('')
const chronology = ref('')
const location = ref('')
const message = ref('')
const loading = ref(false)

async function submitReport() {
  message.value = ''
  loading.value = true

  try {
    const result = await apiRequest('/api/reports', {
      method: 'POST',
      body: JSON.stringify({
        name: name.value,
        title: title.value,
        category: category.value,
        chronology: chronology.value,
        location: location.value
      })
    })

    message.value = result.message

    name.value = ''
    title.value = ''
    category.value = ''
    chronology.value = ''
    location.value = ''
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
      <a href="/dashboard" class="back-link">
        ← Kembali ke Dashboard
      </a>

      <div class="auth-logo">IR</div>

      <h1>Buat Laporan</h1>

      <p class="auth-description">
        Sampaikan informasi dugaan pelanggaran melalui formulir berikut.
      </p>

      <form @submit.prevent="submitReport">
        <label>Nama Pelapor</label>
        <input v-model="name" type="text" required />

        <label>Judul Laporan</label>
        <input v-model="title" type="text" required />

        <label>Kategori Pelanggaran</label>
        <select v-model="category" required>
          <option value="">Pilih kategori</option>
          <option value="Korupsi">Korupsi</option>
          <option value="Penyalahgunaan wewenang">Penyalahgunaan wewenang</option>
          <option value="Penggelapan">Penggelapan</option>
          <option value="Pelanggaran aturan">Pelanggaran aturan</option>
          <option value="Lainnya">Lainnya</option>
        </select>

        <label>Kronologi Kejadian</label>
        <textarea
          v-model="chronology"
          rows="5"
          required
          placeholder="Ceritakan kronologi kejadian..."
        ></textarea>

        <label>Lokasi Kejadian</label>
        <input v-model="location" type="text" />

        <button type="submit" class="auth-button" :disabled="loading">
          {{ loading ? 'Mengirim...' : 'Kirim Laporan' }}
        </button>

        <p v-if="message">{{ message }}</p>
      </form>
    </div>
  </div>
</template>