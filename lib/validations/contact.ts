import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  phone: z.string().min(9, 'Phone is required').max(20).regex(/^[\d\s\+\-\(\)]+$/, 'Invalid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

export type ContactFormData = z.infer<typeof contactSchema>
