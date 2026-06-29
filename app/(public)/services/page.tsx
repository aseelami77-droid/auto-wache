import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { ServiceCard } from '@/components/public/service-card'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our premium car wash and detailing services — from basic hand wash to full ceramic coating in Jeddah.',
}

export default async function ServicesPage() {
  const supabase = await createClient()
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-brand-yellow" />
            Our Services
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">Premium Car Care</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Every service is performed by trained specialists using professional-grade products.
            Your vehicle deserves nothing less.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-brand-black">
        <div className="container mx-auto">
          {services && services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">Services coming soon. Check back shortly.</p>
            </div>
          )}

          <div className="mt-16 text-center bg-brand-yellow/10 border border-brand-yellow/20 rounded-2xl p-10">
            <h2 className="text-2xl font-black text-brand-black dark:text-white mb-3">Not sure which service is right?</h2>
            <p className="text-gray-500 mb-6">Chat with us on WhatsApp and we'll recommend the perfect package for your vehicle.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/booking">Book an Appointment <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
