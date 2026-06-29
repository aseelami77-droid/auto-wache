'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, PHONE, WHATSAPP_NUMBER } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  React.useEffect(() => { setIsOpen(false) }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || isOpen
          ? 'bg-brand-black/95 backdrop-blur-md shadow-xl'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 md:w-10 md:h-10 gradient-yellow rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-brand-yellow/40 transition-shadow">
              <span className="text-brand-black font-black text-sm md:text-base">AW</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm md:text-base leading-tight tracking-wide">Auto Wäsche</span>
              <span className="text-brand-yellow text-[10px] md:text-xs font-medium tracking-widest uppercase">Premium Car Wash</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                  link.href === '/booking'
                    ? 'bg-brand-yellow text-brand-black hover:bg-brand-yellow-dark ml-2'
                    : pathname === link.href
                      ? 'text-brand-yellow'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-white text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{PHONE}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-white/10 bg-brand-black/95 backdrop-blur-md"
          >
            <div className="container mx-auto py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                    link.href === '/booking'
                      ? 'bg-brand-yellow text-brand-black mt-2'
                      : pathname === link.href
                        ? 'text-brand-yellow bg-white/5'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-2 px-4 py-3 text-sm text-gray-300 hover:text-white transition-colors mt-2 border-t border-white/10"
              >
                <Phone className="w-4 h-4" />
                <span>{PHONE}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
