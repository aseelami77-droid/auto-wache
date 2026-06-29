'use client'

import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    q: 'Do I need to make a reservation?',
    a: 'Yes, we work by appointment to ensure each vehicle receives dedicated, unhurried care. You can book online in under 2 minutes.',
  },
  {
    q: 'How long does a car wash take?',
    a: 'Our Basic Wash takes about 30 minutes. Full Detailing can take 3–5 hours. We\'ll always give you an accurate estimate when you book.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept cash, credit/debit cards, and Apple Pay. Payment is collected on-site after your service is complete.',
  },
  {
    q: 'Is ceramic coating worth it?',
    a: 'Absolutely — ceramic coating provides 2+ years of hydrophobic protection, UV resistance, and a deep glossy finish that ordinary wax cannot match.',
  },
  {
    q: 'Do you offer pickup and delivery?',
    a: 'We currently serve customers at our Jeddah location. Contact us on WhatsApp to discuss special arrangements.',
  },
  {
    q: 'What if I need to cancel or reschedule?',
    a: 'Please contact us at least 3 hours before your appointment via WhatsApp or phone and we\'ll be happy to reschedule.',
  },
]

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(null)

  return (
    <section className="py-24 bg-brand-black">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-3">
            <div className="w-8 h-px bg-brand-yellow" />
            FAQ
            <div className="w-8 h-px bg-brand-yellow" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Common Questions
          </h2>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left text-white hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-sm md:text-base pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <Plus className="w-5 h-5 text-brand-yellow" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
