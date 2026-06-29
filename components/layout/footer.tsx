import Link from 'next/link'
import { Phone, MapPin, Clock } from 'lucide-react'
import { InstagramIcon } from '@/components/ui/icons'
import { NAV_LINKS, PHONE, INSTAGRAM_URL, GOOGLE_MAPS_URL, WHATSAPP_NUMBER } from '@/lib/constants'
import { getBusinessHoursForDisplay } from '@/lib/business-hours'

export function Footer() {
  const hours = getBusinessHoursForDisplay()

  return (
    <footer className="bg-brand-black text-gray-300">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gradient-yellow rounded-lg flex items-center justify-center">
                <span className="text-brand-black font-black text-base">AW</span>
              </div>
              <div>
                <div className="text-white font-bold">Auto Wäsche</div>
                <div className="text-brand-yellow text-xs font-medium tracking-widest uppercase">Premium Car Wash</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Jeddah's premier car wash and detailing studio. We treat every vehicle like our own.
            </p>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-brand-yellow hover:text-brand-black rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-brand-yellow hover:text-brand-black rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-yellow" />
              Hours
            </h3>
            <ul className="space-y-1.5">
              {hours.map(({ day, hours: h }) => (
                <li key={day} className="flex justify-between text-sm">
                  <span className="text-gray-400">{day}</span>
                  <span className="text-gray-300 text-xs">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-brand-yellow transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-brand-yellow transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  Jeddah, Saudi Arabia
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center w-full px-4 py-3 text-sm font-semibold bg-brand-yellow text-brand-black rounded-lg hover:bg-brand-yellow-dark transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Auto Wäsche. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Jeddah, Saudi Arabia
          </p>
        </div>
      </div>
    </footer>
  )
}
