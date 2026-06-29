'use client'

import { Star, Trash2 } from 'lucide-react'
import { deleteGalleryImage, toggleGalleryFeatured } from '@/actions/gallery'
import { useToast } from '@/hooks/use-toast'
import type { GalleryImage } from '@/types/database'

export function GalleryItemActions({ image }: { image: GalleryImage }) {
  const { toast } = useToast()

  const handleDelete = async () => {
    if (!confirm('Delete this image?')) return
    const result = await deleteGalleryImage(image.id, image.image_url)
    if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
    else toast({ title: 'Deleted', variant: 'success' })
  }

  const handleFeature = async () => {
    const result = await toggleGalleryFeatured(image.id, !image.is_featured)
    if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handleFeature}
        className={`p-1.5 rounded-lg transition-colors ${image.is_featured ? 'bg-brand-yellow text-brand-black' : 'bg-white/20 text-white hover:bg-white/30'}`}
        title="Toggle featured"
      >
        <Star className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={handleDelete}
        className="p-1.5 rounded-lg bg-red-500/80 text-white hover:bg-red-500 transition-colors"
        title="Delete"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
