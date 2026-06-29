import { z } from 'zod'

export const settingsSchema = z.object({
  business_name: z.string().min(1, 'Business name is required').max(100),
  phone: z.string().min(9).max(20),
  instagram: z.string().url('Must be a valid URL').or(z.literal('')),
  google_maps: z.string().url('Must be a valid URL').or(z.literal('')),
  address: z.string().max(200),
  primary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid hex color'),
  hours_friday: z.string(),
  hours_saturday: z.string(),
  hours_sunday: z.string(),
  hours_monday: z.string(),
  hours_tuesday: z.string(),
  hours_wednesday: z.string(),
  hours_thursday: z.string(),
})

export type SettingsFormData = z.infer<typeof settingsSchema>
