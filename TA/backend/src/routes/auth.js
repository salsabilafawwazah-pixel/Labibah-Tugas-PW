import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomUUID, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { createToken } from '../middleware/authMiddleware.js'

const scryptAsync = promisify(scrypt)

const dataPath = fileURLToPath(
    new URL('../../data/users.json', import.meta.url)
)

async function readUsers() {
    try {
        const data = await readFile(dataPath, 'utf8')
        return JSON.parse(data)
    } catch (error) {
        if (error.code === 'ENOENT') return []
        throw error
    }
}

async function saveUsers(users) {
    await writeFile(dataPath, JSON.stringify(users, null, 2))
}

async function hashPassword(password) {
    const salt = randomUUID()
    const hash = await scryptAsync(password, salt, 64)

    return `${salt}:${hash.toString('hex')}`
}

async function verifyPassword(password, storedPassword) {
    const [salt, storedHash] = storedPassword.split(':')
    const hash = await scryptAsync(password, salt, 64)

    return timingSafeEqual(
        Buffer.from(storedHash, 'hex'),
        hash
    )
}

export async function register(req, res) {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Nama, email, dan password wajib diisi'
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                status: 'error',
                message: 'Password minimal 8 karakter'
            })
        }

        const users = await readUsers()

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.trim().toLowerCase()
        )

        if (existingUser) {
            return res.status(409).json({
                status: 'error',
                message: 'Email sudah terdaftar'
            })
        }

        const newUser = {
            id: randomUUID(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: await hashPassword(password),
            role: "pelapor",
            createdAt: new Date().toISOString()
        }

        users.push(newUser)
        await saveUsers(users)

        return res.status(201).json({
            status: 'success',
            message: 'Pendaftaran berhasil',
         user: {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role
}
        })
    } catch {
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        })
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Email dan password wajib diisi'
            })
        }

        const users = await readUsers()

        const user = users.find(
            item => item.email === email.trim().toLowerCase()
        )

        if (!user || !(await verifyPassword(password, user.password))) {
            return res.status(401).json({
                status: 'error',
                message: 'Email atau password salah'
            })
        }

     const token = createToken(user.id)

return res.status(200).json({
    status: 'success',
    message: 'Login berhasil',
    token,
    user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || 'pelapor'
    }
})
    } catch {
        return res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan pada server'
        })
    }
}


export async function createOfficer(req, res) {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Nama, email, dan password wajib diisi'
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                status: 'error',
                message: 'Password minimal 8 karakter'
            })
        }

        const users = await readUsers()

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.trim().toLowerCase()
        )

        if (existingUser) {
            return res.status(409).json({
                status: 'error',
                message: 'Email sudah terdaftar'
            })
        }

        const newUser = {
            id: randomUUID(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: await hashPassword(password),
            role: 'petugas',
            createdAt: new Date().toISOString()
        }

        users.push(newUser)
        await saveUsers(users)

        return res.status(201).json({
            status: 'success',
            message: 'Akun Petugas berhasil dibuat'
        })

    } catch {
        return res.status(500).json({
            status: 'error',
            message: 'Gagal membuat akun Petugas'
        })
    }
}
