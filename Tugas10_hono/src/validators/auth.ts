
import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),

  email: z.string().email('Format email tidak valid'),

  password: z.string().min(8, 'Password minimal 8 karakter'),

  age: z.number().min(17, 'Umur minimal 17 tahun')
})
