'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { settingsSchema } from '@/lib/validations/settings'
import type { BusinessSettings } from '@/types/database'

export async function updateSettings(formData: unknown) {
  const parsed = settingsSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid data' }
  }

  const supabase = createAdminClient()
  const entries = Object.entries(parsed.data) as [string, string][]

  const upserts = entries.map(([key, value]) => ({
    key,
    value: value ?? '',
  }))

  const { error } = await supabase
    .from('settings')
    .upsert(upserts, { onConflict: 'key' })

  if (error) return { error: 'Failed to save settings' }

  revalidatePath('/admin/settings')
  revalidatePath('/')
  return { success: true }
}

export async function uploadLogo(formData: FormData) {
  const file = formData.get('file') as File
  if (!file) return { error: 'No file provided' }

  const supabase = createAdminClient()
  const ext = file.name.split('.').pop()
  const path = `logo.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('settings')
    .upload(path, file, { contentType: file.type, upsert: true })

  if (uploadError) return { error: 'Failed to upload logo' }

  const { data } = supabase.storage.from('settings').getPublicUrl(path)

  // Save to settings table
  await supabase
    .from('settings')
    .upsert({ key: 'logo_url', value: data.publicUrl }, { onConflict: 'key' })

  revalidatePath('/admin/settings')
  revalidatePath('/')
  return { success: true, url: data.publicUrl }
}

export async function getSettings(): Promise<BusinessSettings> {
  const supabase = createAdminClient()
  const { data } = await supabase.from('settings').select('key, value')

  const map: Record<string, string | null> = {}
  if (data) {
    for (const row of data) {
      map[row.key] = row.value
    }
  }

  return {
    business_name:   map['business_name']   ?? 'Auto Wäsche',
    phone:           map['phone']           ?? '+966 50 535 0890',
    instagram:       map['instagram']       ?? 'https://www.instagram.com/auto.wascheksa',
    google_maps:     map['google_maps']     ?? 'https://maps.app.goo.gl/1FYyifCuQJVY9pfK6',
    address:         map['address']         ?? 'Jeddah, Saudi Arabia',
    logo_url:        map['logo_url']        ?? null,
    primary_color:   map['primary_color']   ?? '#FFC107',
    hours_friday:    map['hours_friday']    ?? '16:00-02:00',
    hours_saturday:  map['hours_saturday']  ?? '15:00-01:00',
    hours_sunday:    map['hours_sunday']    ?? '15:00-01:00',
    hours_monday:    map['hours_monday']    ?? '15:00-01:00',
    hours_tuesday:   map['hours_tuesday']   ?? '15:00-01:00',
    hours_wednesday: map['hours_wednesday'] ?? '15:00-01:00',
    hours_thursday:  map['hours_thursday']  ?? '15:00-01:00',
  }
}
