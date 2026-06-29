'use server'

import { contactSchema } from '@/lib/validations/contact'

export async function sendContactMessage(formData: unknown) {
  const parsed = contactSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid form data' }
  }

  // In production: send via WhatsApp API, email service (Resend/SendGrid), etc.
  // For now: log and return success — business uses WhatsApp directly
  console.log('Contact message:', parsed.data)

  return { success: true }
}
