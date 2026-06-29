'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import type { GalleryCategory } from '@/types/database'

export async function uploadGalleryImage(formData: FormData) {
  const file = formData.get('file') as File
  const category = (formData.get('category') as GalleryCategory) ?? 'other'
  const title = (formData.get('title') as string) ?? ''

  if (!file) return { error: 'No file provided' }

  const supabase = createAdminClient()
  const ext = file.name.split('.').pop()
  const path = `${category}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('gallery')
    .upload(path, file, { contentType: file.type, upsert: false })

  if (uploadError) return { error: 'Failed to upload image' }

  const { data } = supabase.storage.from('gallery').getPublicUrl(path)

  const { error: dbError } = await supabase
    .from('gallery')
    .insert({ image_url: data.publicUrl, category, title: title || null })

  if (dbError) return { error: 'Failed to save image record' }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function deleteGalleryImage(id: string, imageUrl: string) {
  const supabase = createAdminClient()

  // Extract storage path from public URL
  const url = new URL(imageUrl)
  const pathParts = url.pathname.split('/gallery/')
  if (pathParts[1]) {
    await supabase.storage.from('gallery').remove([pathParts[1]])
  }

  const { error } = await supabase.from('gallery').delete().eq('id', id)
  if (error) return { error: 'Failed to delete image' }

  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function toggleGalleryFeatured(id: string, isFeatured: boolean) {
  const supabase = createAdminClient()
  const { error } = await supabase
    .from('gallery')
    .update({ is_featured: isFeatured })
    .eq('id', id)

  if (error) return { error: 'Failed to update image' }

  revalidatePath('/admin/gallery')
  revalidatePath('/')
  return { success: true }
}
