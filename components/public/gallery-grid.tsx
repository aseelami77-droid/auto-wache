'use client'

import * as React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { GALLERY_CATEGORY_LABELS } from '@/lib/constants'
import type { GalleryImage, GalleryCategory } from '@/types/database'

interface GalleryGridProps {
  images: GalleryImage[]
  showFilter?: boolean
}

export function GalleryGrid({ images, showFilter = true }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = React.useState<GalleryCategory | 'all'>('all')
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null)

  const categories = React.useMemo(() => {
    const cats = new Set(images.map(img => img.category))
    return ['all', ...Array.from(cats)] as (GalleryCategory | 'all')[]
  }, [images])

  const filtered = React.useMemo(() => {
    if (activeCategory === 'all') return images
    return images.filter(img => img.category === activeCategory)
  }, [images, activeCategory])

  // Keyboard navigation for lightbox
  React.useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') setLightboxIndex(i => i !== null ? Math.max(0, i - 1) : null)
      if (e.key === 'ArrowRight') setLightboxIndex(i => i !== null ? Math.min(filtered.length - 1, i + 1) : null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, filtered.length])

  return (
    <div>
      {/* Category filter */}
      {showFilter && categories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-brand-yellow text-brand-black shadow-md'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
              }`}
            >
              {cat === 'all' ? 'All' : GALLERY_CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <motion.div
        layout
        className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3"
      >
        {filtered.map((image, index) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5"
            onClick={() => setLightboxIndex(index)}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={image.image_url}
                alt={image.title ?? 'Gallery image'}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Prev */}
            {lightboxIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => i! - 1) }}
                className="absolute left-4 p-3 text-white/70 hover:text-white transition-colors z-10 bg-white/10 rounded-full"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl max-h-[85vh] w-full mx-12"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].image_url}
                alt={filtered[lightboxIndex].title ?? 'Gallery image'}
                width={1200}
                height={800}
                className="object-contain max-h-[85vh] mx-auto rounded-xl"
              />
              {filtered[lightboxIndex].title && (
                <div className="text-center mt-3 text-white/70 text-sm">
                  {filtered[lightboxIndex].title}
                </div>
              )}
              <div className="text-center mt-1 text-white/40 text-xs">
                {lightboxIndex + 1} / {filtered.length}
              </div>
            </motion.div>

            {/* Next */}
            {lightboxIndex < filtered.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => i! + 1) }}
                className="absolute right-4 p-3 text-white/70 hover:text-white transition-colors z-10 bg-white/10 rounded-full"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
