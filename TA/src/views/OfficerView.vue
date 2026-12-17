
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { apiRequest } from '../services/api.js'

const router = useRouter()

const reports = ref([])
const loading = ref(true)
const saving = ref(false)
const message = ref('')

async function loadReports() {
    loading.value = true
    message.value = ''

    try {
        const result = await apiRequest('/api/reports')
        reports.value = result.reports
    } catch (error) {
        message.value = error.message
    } finally {
        loading.value = false
    }
}

async function updateStatus(report) {
    saving.value = true
    message.value = ''

    try {
        const result = await apiRequest('/api/reports/status', {
            method: 'PUT',
            body: JSON.stringify({
                id: report.id,
                status: report.status
            })
        })

        message.value = result.message
        await loadReports()

    } catch (error) {
        message.value = error.message
    } finally {
        saving.value = false
    }
}

function logout() {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    router.push('/login')
}

onMounted(loadReports)
</script>

<template>
    <div class="officer-page">

        <header class="officer-header">
            <div>
                <h1>Dashboard Petugas</h1>
                <p>Pengelolaan Laporan Integrity Report</p>
            </div>

            <button class="logout-button" @click="logout">
                Logout
            </button>
        </header>

        <p v-if="loading">Memuat laporan...</p>

        <p v-else-if="message">{{ message }}</p>

        <div v-if="!loading">
            <h3>Total Laporan: {{ reports.length }}</h3>

            <div
                v-for="report in reports"
                :key="report.id"
                class="report-card"
            >
                <h2>{{ report.title }}</h2>

                <p><strong>Pelapor:</strong> {{ report.name }}</p>
                <p><strong>Kategori:</strong> {{ report.category }}</p>
                <p><strong>Lokasi:</strong> {{ report.location || '-' }}</p>
                <p><strong>Kronologi:</strong> {{ report.chronology }}</p>

                <p>
                    <strong>Tanggal:</strong>
                    {{ new Date(report.createdAt).toLocaleString('id-ID') }}
                </p>

                <label>Status Laporan</label>

                <select v-model="report.status">
                    <option value="Menunggu">Menunggu</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                </select>

                <button
                    class="update-button"
                    :disabled="saving"
                    @click="updateStatus(report)"
                >
                    {{ saving ? 'Menyimpan...' : 'Simpan Status' }}
                </button>
            </div>
        </div>

    </div>
</template>

<style scoped>
.officer-page {
    padding: 24px;
    max-width: 1000px;
    margin: auto;
}

.officer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 24px;
}

.report-card {
    padding: 20px;
    margin-top: 18px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background: white;
}

.report-card p {
    line-height: 1.6;
    overflow-wrap: anywhere;
}

select {
    display: block;
    width: 100%;
    padding: 12px;
    margin: 10px 0;
    border-radius: 8px;
    border: 1px solid #ccc;
}

.update-button,
.logout-button {
    padding: 11px 18px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    background: #2563eb;
    color: white;
}

.logout-button {
    background: #dc2626;
}

button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}
</style>
