'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { serviceSchema } from '@/lib/validations/service'

export async function createService(formData: unknown, imageUrl?: string) {
  const parsed = serviceSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid data' }
  }

  const supabase = createAdminClient()
  const { error } = await supabase
    .from('services')
    .insert({ ...parsed.data, image_url: imageUrl ?? null })

  if (error) return { error: 'Failed to create service' }

  revalidatePath('/admin/services')
  revalidatePath('/services')
  return { success: true }
}

export async function updateService(id: string, formData: unknown, imageUrl?: string) {
  const parsed = serviceSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid data' }
  }

  const supabase = createAdminClient()
  const updateData = imageUrl !== undefined
    ? { ...parsed.data, image_url: imageUrl }
    : parsed.data

  const { error } = await supabase
    .from('services')
    .update(updateData)
    .eq('id', id)

  if (error) return { error: 'Failed to update service' }

  revalidatePath('/admin/services')
  revalidatePath('/services')
  return { success: true }
}

export async function deleteService(id: string) {
  const supabase = createAdminClient()

  const { error } = await supabase
    .from('services')
    .delete()
    .eq('id', id)

  if (error) return { error: 'Cannot delete service — it may have existing bookings' }

  revalidatePath('/admin/services')
  revalidatePath('/services')
  return { success: true }
}

export async function toggleServiceVisibility(id: string, isActive: boolean) {
  const supabase = createAdminClient()

  const { error } = await supabase
    .from('services')
    .update({ is_active: isActive })
    .eq('id', id)

  if (error) return { error: 'Failed to update service' }

  revalidatePath('/admin/services')
  revalidatePath('/services')
  return { success: true }
}

export async function uploadServiceImage(formData: FormData) {
  const file = formData.get('file') as File
  if (!file) return { error: 'No file provided' }

  const supabase = createAdminClient()
  const ext = file.name.split('.').pop()
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const { error } = await supabase.storage
    .from('services')
    .upload(path, file, { contentType: file.type, upsert: false })

  if (error) return { error: 'Failed to upload image' }

  const { data } = supabase.storage.from('services').getPublicUrl(path)
  return { success: true, url: data.publicUrl }
}
