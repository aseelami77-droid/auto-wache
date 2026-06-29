import { z } from 'zod'

export const serviceSchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  name_ar: z.string().max(100).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
  description_ar: z.string().max(1000).optional(),
  price: z.coerce.number().min(0, 'Price must be positive'),
  duration_minutes: z.coerce.number().int().min(15, 'Minimum 15 minutes'),
  is_active: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
})

export type ServiceFormData = z.infer<typeof serviceSchema>
