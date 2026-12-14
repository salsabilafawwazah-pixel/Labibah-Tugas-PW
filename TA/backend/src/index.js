
import { createServer } from 'node:http'
import { register, login } from './routes/auth.js'
import { createReport, getReports } from './routes/reports.js'

const server = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        res.writeHead(204)
        return res.end()
    }

    const url = new URL(req.url, 'http://localhost:3000')

    const response = {
        status(code) {
            res.statusCode = code
            return this
        },
        json(data) {
            res.end(JSON.stringify(data))
        }
    }

    // Halaman utama
    if (req.method === 'GET' && url.pathname === '/') {
        res.writeHead(200)
        return res.end(JSON.stringify({
            status: 'success',
            message: 'Integrity Report API Berhasil Berjalan!'
        }))
    }

    // Cek kondisi backend
    if (req.method === 'GET' && url.pathname === '/api/health') {
        res.writeHead(200)
        return res.end(JSON.stringify({
            status: 'success',
            message: 'Backend Integrity Report aktif'
        }))
    }

    // Mengambil data laporan
    if (req.method === 'GET' && url.pathname === '/api/reports') {
        return await getReports(req, response)
    }

    // Rute yang membutuhkan data JSON
    if (
        req.method === 'POST' &&
        [
            '/api/auth/register',
            '/api/auth/login',
            '/api/reports'
        ].includes(url.pathname)
    ) {
        try {
            let body = ''

            for await (const chunk of req) {
                body += chunk

                if (body.length > 10000) {
                    res.writeHead(413)
                    return res.end(JSON.stringify({
                        status: 'error',
                        message: 'Data terlalu besar'
                    }))
                }
            }

            req.body = JSON.parse(body)

            if (url.pathname === '/api/auth/register') {
                return await register(req, response)
            }

            if (url.pathname === '/api/auth/login') {
                return await login(req, response)
            }

            if (url.pathname === '/api/reports') {
                return await createReport(req, response)
            }

        } catch {
            res.writeHead(400)
            return res.end(JSON.stringify({
                status: 'error',
                message: 'Format JSON tidak valid'
            }))
        }
    }

    // Jika alamat API tidak ditemukan
    res.writeHead(404)
    res.end(JSON.stringify({
        status: 'error',
        message: 'Alamat API tidak ditemukan'
    }))
})

server.listen(3000, () => {
    console.log('Integrity Report API berjalan di http://localhost:3000')
})
