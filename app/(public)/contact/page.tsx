import type { Metadata } from 'next'
import { Phone, MapPin, Clock } from 'lucide-react'
import { InstagramIcon } from '@/components/ui/icons'
import { ContactForm } from '@/components/public/contact-form'
import { getBusinessHoursForDisplay } from '@/lib/business-hours'
import { PHONE, INSTAGRAM_URL, GOOGLE_MAPS_URL, WHATSAPP_NUMBER, ADDRESS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Auto Wäsche in Jeddah. Call, WhatsApp, or send us a message.',
}

export default function ContactPage() {
  const hours = getBusinessHoursForDisplay()

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-4">
            <div className="w-8 h-px bg-brand-yellow" />
            Contact
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">Get in Touch</h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Questions? Ready to book? We're available via call, WhatsApp, Instagram, or the form below.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 bg-white dark:bg-brand-black-soft">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-8">
              {/* WhatsApp — primary CTA */}
              <div className="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-green-800 dark:text-green-300">WhatsApp (Fastest)</div>
                    <div className="text-sm text-green-700 dark:text-green-400">Typically replies within minutes</div>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Auto%20W%C3%A4sche!%20I%20have%20a%20question.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>

              {/* Other contact methods */}
              <div className="space-y-4">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-white/10 hover:border-brand-yellow/30 transition-colors group"
                >
                  <div className="w-11 h-11 bg-brand-yellow/10 rounded-lg flex items-center justify-center group-hover:bg-brand-yellow/20 transition-colors">
                    <Phone className="w-5 h-5 text-brand-yellow" />
                  </div>
                  <div>
                    <div className="font-semibold dark:text-white text-sm">Phone</div>
                    <div className="text-brand-yellow font-medium">{PHONE}</div>
                  </div>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-white/10 hover:border-brand-yellow/30 transition-colors group"
                >
                  <div className="w-11 h-11 bg-brand-yellow/10 rounded-lg flex items-center justify-center group-hover:bg-brand-yellow/20 transition-colors">
                    <InstagramIcon className="w-5 h-5 text-brand-yellow" />
                  </div>
                  <div>
                    <div className="font-semibold dark:text-white text-sm">Instagram</div>
                    <div className="text-brand-yellow font-medium">@auto.wascheksa</div>
                  </div>
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-white/10 hover:border-brand-yellow/30 transition-colors group"
                >
                  <div className="w-11 h-11 bg-brand-yellow/10 rounded-lg flex items-center justify-center group-hover:bg-brand-yellow/20 transition-colors">
                    <MapPin className="w-5 h-5 text-brand-yellow" />
                  </div>
                  <div>
                    <div className="font-semibold dark:text-white text-sm">Location</div>
                    <div className="text-gray-500 text-sm">{ADDRESS}</div>
                  </div>
                </a>
              </div>

              {/* Hours */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-brand-yellow" />
                  <h3 className="font-bold dark:text-white">Business Hours</h3>
                </div>
                <div className="space-y-2">
                  {hours.map(({ day, hours: h }) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-gray-500">{day}</span>
                      <span className="font-medium dark:text-white">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-gray-50 dark:bg-brand-black rounded-2xl p-8 border border-gray-100 dark:border-white/5">
              <h2 className="text-xl font-bold dark:text-white mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="h-80 bg-gray-100 dark:bg-brand-black-soft">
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
    </>
  )
}
