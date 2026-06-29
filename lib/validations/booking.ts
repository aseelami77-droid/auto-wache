import { z } from 'zod'

export const bookingSchema = z.object({
  customer_name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  customer_phone: z
    .string()
    .min(9, 'Phone number is required')
    .max(20)
    .regex(/^[\d\s\+\-\(\)]+$/, 'Invalid phone number'),
  vehicle_brand: z.string().min(1, 'Vehicle brand is required').max(50),
  vehicle_model: z.string().min(1, 'Vehicle model is required').max(50),
  vehicle_type: z.enum(['sedan', 'suv', 'truck', 'van', 'coupe', 'convertible', 'hatchback', 'wagon', 'other']),
  service_id: z.string().uuid('Please select a service'),
  preferred_date: z.string().min(1, 'Please select a date'),
  preferred_time: z.string().min(1, 'Please select a time'),
  notes: z.string().max(500).optional(),
})

export type BookingFormData = z.infer<typeof bookingSchema>
