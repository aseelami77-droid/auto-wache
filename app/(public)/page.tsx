import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { InstagramIcon } from '@/components/ui/icons'
import { createClient } from '@/lib/supabase/server'
import { Hero } from '@/components/public/hero'
import { Stats } from '@/components/public/stats'
import { ServiceCard } from '@/components/public/service-card'
import { Testimonials } from '@/components/public/testimonials'
import { FAQ } from '@/components/public/faq'
import { Button } from '@/components/ui/button'
import { INSTAGRAM_URL, GOOGLE_MAPS_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants'

export const metadata: Metadata = {
  title: `${SITE_NAME} — Premium Car Wash in Jeddah`,
  description: SITE_DESCRIPTION,
}

export default async function HomePage() {
  const supabase = await createClient()

  const [{ data: services }, { data: reviews }] = await Promise.all([
    supabase.from('services').select('*').eq('is_active', true).order('sort_order').limit(3),
    supabase.from('reviews').select('*').eq('is_approved', true).eq('is_featured', true).order('created_at', { ascending: false }).limit(3),
  ])

  return (
    <>
      <Hero />

      {/* Featured Services */}
      <section className="py-24 bg-white dark:bg-brand-black">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-3">
              <div className="w-8 h-px bg-brand-yellow" />
              Our Services
              <div className="w-8 h-px bg-brand-yellow" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-brand-black dark:text-white mb-4">
              Premium Car Care
            </h2>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              From a quick exterior wash to a full detail — we have a service for every need and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {(services ?? []).map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Stats />

      <Testimonials reviews={reviews ?? []} />

      {/* Instagram / Social CTA */}
      <section className="py-20 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <InstagramIcon className="w-10 h-10 text-brand-yellow mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-black mb-3">Follow Our Work</h2>
          <p className="text-gray-400 mb-8 max-w-sm mx-auto">
            See daily transformations, before & afters, and behind-the-scenes on Instagram.
          </p>
          <Button asChild size="lg" variant="outline">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @auto.wascheksa <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white dark:bg-brand-black-soft">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-3">
                <div className="w-8 h-px bg-brand-yellow" />
                Find Us
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-brand-black dark:text-white mb-4">
                Visit Us in Jeddah
              </h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Conveniently located in Jeddah, Saudi Arabia. Open daily — check our hours and book online for a guaranteed slot.
              </p>
              <Button asChild size="lg">
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </a>
              </Button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl h-72 bg-gray-100 dark:bg-white/5">
              <iframe
                src="https://maps.google.com/maps?q=21.5433,39.1728&z=14&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Auto Wäsche Location"
              />
            </div>
          </div>
        </div>
      </section>

      <FAQ />

      {/* Final CTA */}
      <section className="py-24 gradient-yellow">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black text-brand-black mb-4">
            Ready to Shine?
          </h2>
          <p className="text-brand-black/70 text-lg mb-8 max-w-md mx-auto">
            Book your appointment in under 2 minutes. No registration required.
          </p>
          <Button asChild size="xl" variant="secondary">
            <Link href="/booking">
              Book Your Appointment <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
