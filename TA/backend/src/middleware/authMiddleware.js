
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createHmac, timingSafeEqual } from 'node:crypto'

const dataPath = fileURLToPath(
    new URL('../../data/users.json', import.meta.url)
)

// Kunci rahasia sementara untuk sesi server
const SECRET_KEY = process.env.AUTH_SECRET

if (!SECRET_KEY) {
    throw new Error('AUTH_SECRET belum diatur!')
}
// Membuat token login
export function createToken(userId) {
    const payload = Buffer.from(JSON.stringify({
        id: userId,
        exp: Date.now() + (8 * 60 * 60 * 1000)
    })).toString('base64url')

    const signature = createHmac('sha256', SECRET_KEY)
        .update(payload)
        .digest('base64url')

    return `${payload}.${signature}`
}

// Memeriksa token pengguna
export async function authenticate(req, res) {
    try {
        const authorization = req.headers.authorization

        if (!authorization?.startsWith('Bearer ')) {
            res.status(401).json({
                status: 'error',
                message: 'Silakan login terlebih dahulu'
            })
            return false
        }

        const token = authorization.slice(7)
        const [payload, signature] = token.split('.')

        if (!payload || !signature) {
            res.status(401).json({
                status: 'error',
                message: 'Token tidak valid'
            })
            return false
        }

        const expectedSignature = createHmac('sha256', SECRET_KEY)
            .update(payload)
            .digest('base64url')

        const received = Buffer.from(signature)
        const expected = Buffer.from(expectedSignature)

        if (
            received.length !== expected.length ||
            !timingSafeEqual(received, expected)
        ) {
            res.status(401).json({
                status: 'error',
                message: 'Token tidak valid'
            })
            return false
        }

        const decoded = JSON.parse(
            Buffer.from(payload, 'base64url').toString()
        )

        if (decoded.exp < Date.now()) {
            res.status(401).json({
                status: 'error',
                message: 'Sesi login telah berakhir'
            })
            return false
        }

        const data = await readFile(dataPath, 'utf8')
        const users = JSON.parse(data)

        const user = users.find(item => item.id === decoded.id)

        if (!user) {
            res.status(401).json({
                status: 'error',
                message: 'Pengguna tidak ditemukan'
            })
            return false
        }

        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role || 'pelapor'
        }

        return true

    } catch {
        res.status(401).json({
            status: 'error',
            message: 'Autentikasi gagal'
        })
        return false
    }
}

// Memeriksa hak akses petugas
export function requireOfficer(req, res) {
    if (req.user?.role !== 'petugas') {
        res.status(403).json({
            status: 'error',
            message: 'Akses ditolak. Khusus petugas.'
        })
        return false
    }

    return true
}
