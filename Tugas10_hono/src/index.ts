
import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { registerSchema } from './validators/auth'

const app = new Hono()

app.get('/', (c) => {
  return c.text('API Register Berhasil Berjalan!')
})

app.post(
  '/api/auth/register',
  zValidator('json', registerSchema, (result, c) => {
    if (!result.success) {
      return c.json({
        success: false,
        message: 'Validasi gagal',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message
        }))
      }, 400)
    }
  }),
  (c) => {
    const data = c.req.valid('json')

    return c.json({
      success: true,
      message: 'Pendaftaran berhasil',
      data
    }, 201)
  }
)

export default app

