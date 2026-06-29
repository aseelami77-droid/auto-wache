import Image from 'next/image'
import { createAdminClient } from '@/lib/supabase/admin'
import { GalleryUpload } from './gallery-upload'
import { GalleryItemActions } from './gallery-item-actions'
import { GALLERY_CATEGORY_LABELS } from '@/lib/constants'
import { Image as ImageIcon } from 'lucide-react'

export default async function GalleryAdminPage() {
  const supabase = createAdminClient()
  const { data: images } = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Upload */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Upload Images</h2>
        <GalleryUpload />
      </div>

      {/* Gallery grid */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900 dark:text-white">Gallery ({images?.length ?? 0} images)</h2>
        </div>

        {images && images.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {images.map(image => (
              <div key={image.id} className="group relative rounded-xl overflow-hidden bg-gray-100 dark:bg-white/5 aspect-square">
                <Image
                  src={image.image_url}
                  alt={image.title ?? 'Gallery image'}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <span className="text-xs text-white font-medium bg-black/50 px-2 py-1 rounded-full">
                    {GALLERY_CATEGORY_LABELS[image.category]}
                  </span>
                  {image.is_featured && (
                    <span className="text-xs text-brand-yellow font-medium">★ Featured</span>
                  )}
                  <GalleryItemActions image={image} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <ImageIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No images yet. Upload some above.</p>
          </div>
        )}
      </div>
    </div>
  )
}
