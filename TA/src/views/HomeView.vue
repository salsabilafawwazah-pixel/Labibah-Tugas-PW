
<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<template>
  <div class="app">
    <header class="navbar">
      <div class="brand">
        <div class="logo">IR</div>
        <div>
          <h2>Integrity Report</h2>
          <span>Whistleblowing System</span>
        </div>
      </div>

      <button class="menu-toggle" @click="menuOpen = !menuOpen">
        ☰
      </button>

      <nav :class="{ active: menuOpen }">
        <a href="#beranda" @click="menuOpen = false">Beranda</a>
        <a href="#tentang" @click="menuOpen = false">Tentang</a>
        <a href="#panduan" @click="menuOpen = false">Panduan</a>
       <a href="/login" class="login nav-button">Login</a>
<a href="/register" class="report nav-button">Buat Laporan</a>
      </nav>
    </header>

    <main>
      <section class="hero" id="beranda">
        <div class="hero-content">
          <span class="tag">SISTEM PELAPORAN INTEGRITAS</span>

          <h1>
            Berani Melapor,<br />
            Wujudkan <span>Integritas.</span>
          </h1>

          <p>
            Sampaikan dugaan pelanggaran, penyalahgunaan wewenang,
            dan tindakan tidak sesuai aturan melalui sistem
            pelaporan yang aman dan terstruktur.
          </p>

          <div class="actions">
            <button class="report large">Buat Laporan Sekarang →</button>
            <button class="outline">Pelajari Panduan</button>
          </div>

          <div class="features">
            <div>✓ Kerahasiaan Pelapor</div>
            <div>✓ Pemantauan Laporan</div>
            <div>✓ Pengelolaan Terstruktur</div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="shield">🛡️</div>
          <h3>Integritas Dimulai dari Keberanian</h3>
          <p>Setiap laporan memiliki arti untuk perubahan yang lebih baik.</p>
          <div class="secure">● SISTEM PELAPORAN DIGITAL</div>
        </div>
      </section>

      <section class="information" id="tentang">
        <div>
          <span class="tag">TENTANG SISTEM</span>
          <h2>Kenapa Integrity Report?</h2>
          <p>
            Platform untuk membantu pengguna menyampaikan dugaan
            pelanggaran dan membantu petugas mengelola laporan
            secara lebih sistematis.
          </p>
        </div>

        <div class="info-card">
          <span>🔒</span>
          <h3>Privasi Terjaga</h3>
          <p>Informasi pelapor dibatasi hanya untuk pihak yang berwenang.</p>
        </div>

        <div class="info-card" id="panduan">
          <span>📋</span>
          <h3>Laporan Terstruktur</h3>
          <p>Setiap laporan dilengkapi kronologi dan bukti pendukung.</p>
        </div>
      </section>
    </main>

    <footer>
      © 2026 Integrity Report. Sistem Pelaporan Integritas.
    </footer>
  </div>
</template>
