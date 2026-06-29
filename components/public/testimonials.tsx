'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import type { Review } from '@/types/database'

interface TestimonialsProps {
  reviews: Review[]
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-600'}`}
        />
      ))}
    </div>
  )
}

const FALLBACK_REVIEWS: Review[] = [
  {
    id: '1',
    customer_name: 'Abdullah Al-Harbi',
    customer_phone: null,
    rating: 5,
    comment: 'Absolutely outstanding service! My BMW has never looked this good. The attention to detail is remarkable — every inch was treated with care.',
    is_approved: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    customer_name: 'Khalid Al-Otaibi',
    customer_phone: null,
    rating: 5,
    comment: 'I\'ve tried many car wash services in Jeddah, but Auto Wäsche is on another level. Professional team, premium products, and incredible results.',
    is_approved: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    customer_name: 'Mohammed Al-Zahrani',
    customer_phone: null,
    rating: 5,
    comment: 'The ceramic coating they did on my Land Cruiser is phenomenal. Water beads off like magic. Highly recommended for anyone who cares about their car.',
    is_approved: true,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export function Testimonials({ reviews }: TestimonialsProps) {
  const displayReviews = reviews.length > 0 ? reviews : FALLBACK_REVIEWS

  return (
    <section className="py-24 bg-white dark:bg-brand-black-soft">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-3">
            <div className="w-8 h-px bg-brand-yellow" />
            Testimonials
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-black dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto">
            Trusted by hundreds of car owners across Jeddah.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayReviews.slice(0, 3).map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 bg-gray-50 dark:bg-brand-black rounded-2xl border border-gray-100 dark:border-white/5"
            >
              <Quote className="w-8 h-8 text-brand-yellow/30 mb-4" />
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-sm">
                "{review.comment}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-brand-black dark:text-white text-sm">
                    {review.customer_name}
                  </div>
                </div>
                <StarRating rating={review.rating} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
