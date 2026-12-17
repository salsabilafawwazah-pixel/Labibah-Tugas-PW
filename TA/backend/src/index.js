
import { createServer } from 'node:http'
import { register, login } from './routes/auth.js'
import {
    createReport,
    getReports,
    updateReportStatus
} from './routes/reports.js'
import {
    authenticate,
    requireOfficer
} from './middleware/authMiddleware.js'

const server = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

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

    try {
        if (req.method === 'GET' && url.pathname === '/') {
            return response.status(200).json({
                status: 'success',
                message: 'Integrity Report API Berhasil Berjalan!'
            })
        }

        if (req.method === 'GET' && url.pathname === '/api/health') {
            return response.status(200).json({
                status: 'success',
                message: 'Backend Integrity Report aktif'
            })
        }

        if (req.method === 'GET' && url.pathname === '/api/reports') {
            if (!await authenticate(req, response)) return
            if (!requireOfficer(req, response)) return

            return await getReports(req, response)
        }

        const needsBody =
            (req.method === 'POST' &&
                ['/api/auth/register', '/api/auth/login', '/api/reports'].includes(url.pathname)) ||
            (req.method === 'PUT' && url.pathname === '/api/reports/status')

        if (needsBody) {
            let body = ''

            for await (const chunk of req) {
                body += chunk
            }

            try {
                req.body = body ? JSON.parse(body) : {}
            } catch {
                return response.status(400).json({
                    status: 'error',
                    message: 'Format JSON tidak valid'
                })
            }

            if (req.method === 'POST' && url.pathname === '/api/auth/register') {
                return await register(req, response)
            }

            if (req.method === 'POST' && url.pathname === '/api/auth/login') {
                return await login(req, response)
            }

            if (req.method === 'POST' && url.pathname === '/api/reports') {
                if (!await authenticate(req, response)) return

                if (req.user.role !== 'pelapor') {
                    return response.status(403).json({
                        status: 'error',
                        message: 'Hanya pelapor yang dapat mengirim laporan'
                    })
                }

                return await createReport(req, response)
            }

            if (req.method === 'PUT' && url.pathname === '/api/reports/status') {
                if (!await authenticate(req, response)) return
                if (!requireOfficer(req, response)) return

                return await updateReportStatus(req, response)
            }
        }

        return response.status(404).json({
            status: 'error',
            message: 'Alamat API tidak ditemukan'
        })

    } catch (error) {
        console.error(error)

        return response.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        })
    }
})

server.listen(3000, () => {
    console.log('Integrity Report API berjalan di http://localhost:3000')
})
