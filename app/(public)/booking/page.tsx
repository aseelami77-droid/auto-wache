import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { BookingForm } from '@/components/public/booking-form'
import { Clock, Phone, Shield } from 'lucide-react'
import { PHONE } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: 'Book your premium car wash appointment at Auto Wäsche in Jeddah. No registration required.',
}

interface BookingPageProps {
  searchParams: Promise<{ service?: string }>
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const { service: defaultServiceId } = await searchParams
  const supabase = await createClient()

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-brand-yellow" />
            Booking
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">Book Your Appointment</h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Select your service, pick a time, and you're done. No account needed.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="py-16 bg-gray-50 dark:bg-brand-black-soft">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-3 gap-10 items-start max-w-5xl mx-auto">
            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-white dark:bg-brand-black rounded-2xl p-6 border border-gray-100 dark:border-white/5">
                <Clock className="w-6 h-6 text-brand-yellow mb-3" />
                <h3 className="font-bold dark:text-white mb-2">Business Hours</h3>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li className="flex justify-between"><span>Friday</span><span>4PM – 2AM</span></li>
                  <li className="flex justify-between"><span>Sat – Thu</span><span>3PM – 1AM</span></li>
                </ul>
              </div>

              <div className="bg-white dark:bg-brand-black rounded-2xl p-6 border border-gray-100 dark:border-white/5">
                <Phone className="w-6 h-6 text-brand-yellow mb-3" />
                <h3 className="font-bold dark:text-white mb-2">Need Help?</h3>
                <p className="text-sm text-gray-500 mb-3">Call or WhatsApp us directly.</p>
                <a
                  href={`tel:${PHONE}`}
                  className="text-brand-yellow font-semibold text-sm hover:underline"
                >
                  {PHONE}
                </a>
              </div>

              <div className="bg-white dark:bg-brand-black rounded-2xl p-6 border border-gray-100 dark:border-white/5">
                <Shield className="w-6 h-6 text-brand-yellow mb-3" />
                <h3 className="font-bold dark:text-white mb-2">Our Promise</h3>
                <p className="text-sm text-gray-500">
                  100% satisfaction guaranteed. If you're not happy, we'll redo the service free of charge.
                </p>
              </div>
            </div>

            {/* Booking form card */}
            <div className="lg:col-span-2 bg-white dark:bg-brand-black rounded-2xl p-8 border border-gray-100 dark:border-white/5 shadow-sm">
              <BookingForm
                services={services ?? []}
                defaultServiceId={defaultServiceId}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
