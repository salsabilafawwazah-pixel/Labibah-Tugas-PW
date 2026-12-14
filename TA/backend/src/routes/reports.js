import { readFile, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const dataPath = fileURLToPath(
    new URL('../../data/reports.json', import.meta.url)
)

async function readReports() {
    try {
        const data = await readFile(dataPath, 'utf8')
        return JSON.parse(data)
    } catch (error) {
        if (error.code === 'ENOENT') return []
        throw error
    }
}

async function saveReports(reports) {
    await writeFile(dataPath, JSON.stringify(reports, null, 2))
}

// Membuat laporan baru
export async function createReport(req, res) {
    try {
        const {
            name,
            title,
            category,
            chronology,
            location
        } = req.body

        if (!name || !title || !category || !chronology) {
            return res.status(400).json({
                status: 'error',
                message: 'Data laporan wajib dilengkapi'
            })
        }

        const reports = await readReports()

        const newReport = {
            id: randomUUID(),
            name: name.trim(),
            title: title.trim(),
            category,
            chronology: chronology.trim(),
            location: location?.trim() || '',
            status: 'Menunggu',
            createdAt: new Date().toISOString()
        }

        reports.push(newReport)

        await saveReports(reports)

        return res.status(201).json({
            status: 'success',
            message: 'Laporan berhasil dikirim',
            report: newReport
        })

    } catch {
        return res.status(500).json({
            status: 'error',
            message: 'Gagal menyimpan laporan'
        })
    }
}

// Menampilkan seluruh laporan
export async function getReports(req, res) {
    try {
        const reports = await readReports()

        return res.status(200).json({
            status: 'success',
            total: reports.length,
            reports
        })

    } catch {
        return res.status(500).json({
            status: 'error',
            message: 'Gagal mengambil data laporan'
        })
    }
}