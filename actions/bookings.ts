'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { bookingSchema } from '@/lib/validations/booking'
import { isTimeSlotValid } from '@/lib/business-hours'
import type { BookingStatus } from '@/types/database'

export async function createBooking(formData: unknown) {
  const parsed = bookingSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid form data' }
  }

  const data = parsed.data
  const supabase = createAdminClient()

  // Validate date is not in the past
  const bookingDate = new Date(data.preferred_date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (bookingDate < today) {
    return { error: 'Booking date cannot be in the past' }
  }

  // Validate time slot against business hours
  if (!isTimeSlotValid(bookingDate, data.preferred_time)) {
    return { error: 'Selected time is outside business hours' }
  }

  // Fetch service info
  const { data: service, error: serviceError } = await supabase
    .from('services')
    .select('id, name, price, is_active')
    .eq('id', data.service_id)
    .eq('is_active', true)
    .single()

  if (serviceError || !service) {
    return { error: 'Selected service is unavailable' }
  }

  // Check for duplicate booking (same date+time, non-cancelled)
  const { data: existing } = await supabase
    .from('bookings')
    .select('id')
    .eq('preferred_date', data.preferred_date)
    .eq('preferred_time', data.preferred_time)
    .neq('status', 'cancelled')
    .maybeSingle()

  if (existing) {
    return { error: 'This time slot is already booked. Please choose another time.' }
  }

  // Upsert customer by phone
  const { data: customer, error: customerError } = await supabase
    .from('customers')
    .upsert(
      { full_name: data.customer_name, phone: data.customer_phone },
      { onConflict: 'phone', ignoreDuplicates: false }
    )
    .select('id')
    .single()

  if (customerError) {
    return { error: 'Failed to process your information. Please try again.' }
  }

  // Create booking
  const { data: booking, error: bookingError } = await supabase
    .from('bookings')
    .insert({
      customer_id:    customer.id,
      service_id:     service.id,
      customer_name:  data.customer_name,
      customer_phone: data.customer_phone,
      vehicle_brand:  data.vehicle_brand,
      vehicle_model:  data.vehicle_model,
      vehicle_type:   data.vehicle_type,
      preferred_date: data.preferred_date,
      preferred_time: data.preferred_time,
      notes:          data.notes ?? null,
      service_name:   service.name,
      service_price:  service.price,
      status:         'pending',
    })
    .select('id')
    .single()

  if (bookingError) {
    if (bookingError.code === '23505') {
      return { error: 'This time slot was just taken. Please choose another time.' }
    }
    return { error: 'Failed to create booking. Please try again.' }
  }

  revalidatePath('/admin/bookings')
  revalidatePath('/admin')

  return { success: true, bookingId: booking.id }
}

export async function updateBookingStatus(bookingId: string, status: BookingStatus) {
  const supabase = createAdminClient()

  const { error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', bookingId)

  if (error) return { error: 'Failed to update booking status' }

  revalidatePath('/admin/bookings')
  revalidatePath('/admin')
  return { success: true }
}

export async function deleteBooking(bookingId: string) {
  const supabase = createAdminClient()

  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId)

  if (error) return { error: 'Failed to delete booking' }

  revalidatePath('/admin/bookings')
  revalidatePath('/admin')
  return { success: true }
}
