<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const user = ref(
  JSON.parse(localStorage.getItem('user') || 'null')
)

function logout() {
  localStorage.removeItem('user')
  router.push('/login')
}
</script>

<template>
  <div class="dashboard-page">
    <header class="dashboard-header">
      <div class="brand">
        <div class="logo">IR</div>
        <div>
          <h2>Integrity Report</h2>
          <span>Sistem Pelaporan Pelanggaran</span>
        </div>
      </div>

      <button class="login" @click="logout">
        Keluar
      </button>
    </header>

    <main class="dashboard-content">
      <p class="tag">DASHBOARD PENGGUNA</p>

      <h1>
        Selamat Datang, {{ user?.name || 'Pengguna' }}!
      </h1>

      <p>
        Selamat menggunakan sistem Integrity Report.
        Sampaikan laporan dugaan pelanggaran secara terstruktur.
      </p>

      <div class="dashboard-card">
  <h2>Menu Pelaporan</h2>
  <p>
    Sampaikan laporan dugaan pelanggaran melalui sistem Integrity Report.
  </p>

  <button class="auth-button" @click="router.push('/report')">
    Buat Laporan
  </button>
</div>
    </main>
  </div>
</template>