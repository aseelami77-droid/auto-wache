import { createAdminClient } from '@/lib/supabase/admin'
import { ReviewActions } from './review-actions'
import { formatDate } from '@/lib/utils'
import { Star, MessageSquare } from 'lucide-react'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-300'}`} />
      ))}
    </div>
  )
}

export default async function ReviewsPage() {
  const supabase = createAdminClient()
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false })

  const pending = reviews?.filter(r => !r.is_approved) ?? []
  const approved = reviews?.filter(r => r.is_approved) ?? []

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Pending */}
      {pending.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-amber-200 dark:border-amber-500/20">
            <h2 className="font-bold text-amber-800 dark:text-amber-300">Pending Approval ({pending.length})</h2>
          </div>
          <div className="divide-y divide-amber-100 dark:divide-amber-500/10">
            {pending.map(review => (
              <div key={review.id} className="px-5 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-gray-900 dark:text-white">{review.customer_name}</span>
                      <StarRating rating={review.rating} />
                      <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                  </div>
                  <ReviewActions review={review} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Approved */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-white/5">
          <h2 className="font-bold text-gray-900 dark:text-white">Approved Reviews ({approved.length})</h2>
        </div>
        <div className="divide-y divide-gray-50 dark:divide-white/5">
          {approved.map(review => (
            <div key={review.id} className="px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="font-semibold text-gray-900 dark:text-white">{review.customer_name}</span>
                    <StarRating rating={review.rating} />
                    {review.is_featured && (
                      <span className="text-xs px-2 py-0.5 bg-brand-yellow/10 text-brand-yellow rounded-full font-medium">★ Featured</span>
                    )}
                    <span className="text-xs text-gray-400">{formatDate(review.created_at)}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{review.comment}</p>
                </div>
                <ReviewActions review={review} />
              </div>
            </div>
          ))}
          {!approved.length && (
            <div className="text-center py-12 text-gray-400">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No approved reviews yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
