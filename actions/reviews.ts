'use server'

import { revalidatePath } from 'next/cache'
import { createAdminClient } from '@/lib/supabase/admin'
import { z } from 'zod'

const reviewSchema = z.object({
  customer_name: z.string().min(2).max(100),
  customer_phone: z.string().max(20).optional(),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(10).max(1000),
})

export async function submitReview(formData: unknown) {
  const parsed = reviewSchema.safeParse(formData)
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Invalid data' }
  }

  const supabase = createAdminClient()
  const { error } = await supabase.from('reviews').insert({
    ...parsed.data,
    is_approved: false,
    is_featured: false,
  })

  if (error) return { error: 'Failed to submit review' }
  return { success: true }
}

export async function approveReview(id: string, approved: boolean) {
  const supabase = createAdminClient()
  const { error } = await supabase
    .from('reviews')
    .update({ is_approved: approved })
    .eq('id', id)

  if (error) return { error: 'Failed to update review' }

  revalidatePath('/admin/reviews')
  revalidatePath('/')
  return { success: true }
}

export async function featureReview(id: string, featured: boolean) {
  const supabase = createAdminClient()
  const { error } = await supabase
    .from('reviews')
    .update({ is_featured: featured })
    .eq('id', id)

  if (error) return { error: 'Failed to update review' }

  revalidatePath('/admin/reviews')
  revalidatePath('/')
  return { success: true }
}

export async function deleteReview(id: string) {
  const supabase = createAdminClient()
  const { error } = await supabase.from('reviews').delete().eq('id', id)

  if (error) return { error: 'Failed to delete review' }

  revalidatePath('/admin/reviews')
  return { success: true }
}
