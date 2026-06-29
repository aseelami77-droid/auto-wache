import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { GalleryGrid } from '@/components/public/gallery-grid'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'See our work — exterior detailing, interior cleaning, before & after transformations.',
}

export default async function GalleryPage() {
  const supabase = await createClient()
  const { data: images } = await supabase
    .from('gallery')
    .select('*')
    .order('sort_order')
    .order('created_at', { ascending: false })

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-brand-yellow" />
            Gallery
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">Our Work</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Before & after transformations, exterior finishes, interior deep cleans.
            Every car we touch becomes a showcase.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-white dark:bg-brand-black">
        <div className="container mx-auto">
          {images && images.length > 0 ? (
            <GalleryGrid images={images} showFilter />
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg mb-6">Gallery coming soon. Follow us on Instagram to see our latest work.</p>
              <Button asChild variant="outline">
                <a href="https://www.instagram.com/auto.wascheksa" target="_blank" rel="noopener noreferrer">
                  @auto.wascheksa <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-black">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4">Want Your Car to Look Like This?</h2>
          <Button asChild size="xl">
            <Link href="/booking">Book Now <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </>
  )
}
