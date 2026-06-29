'use client'

import { Check, X, Star, Trash2 } from 'lucide-react'
import { approveReview, featureReview, deleteReview } from '@/actions/reviews'
import { useToast } from '@/hooks/use-toast'
import type { Review } from '@/types/database'

export function ReviewActions({ review }: { review: Review }) {
  const { toast } = useToast()

  return (
    <div className="flex gap-1.5 shrink-0">
      <button
        onClick={async () => {
          const result = await approveReview(review.id, !review.is_approved)
          if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
          else toast({ title: review.is_approved ? 'Hidden' : 'Approved', variant: 'success' })
        }}
        className={`p-1.5 rounded-lg transition-colors ${review.is_approved ? 'bg-gray-100 dark:bg-white/10 text-gray-500 hover:bg-red-50 hover:text-red-500' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
        title={review.is_approved ? 'Unapprove' : 'Approve'}
      >
        {review.is_approved ? <X className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />}
      </button>
      {review.is_approved && (
        <button
          onClick={async () => {
            const result = await featureReview(review.id, !review.is_featured)
            if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
          }}
          className={`p-1.5 rounded-lg transition-colors ${review.is_featured ? 'bg-brand-yellow text-brand-black' : 'bg-gray-100 dark:bg-white/10 text-gray-500 hover:bg-brand-yellow/20'}`}
          title="Toggle featured"
        >
          <Star className="w-3.5 h-3.5" />
        </button>
      )}
      <button
        onClick={async () => {
          if (!confirm('Delete this review?')) return
          const result = await deleteReview(review.id)
          if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
          else toast({ title: 'Deleted', variant: 'success' })
        }}
        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
