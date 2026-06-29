import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Star, Shield, Zap, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Auto Wäsche — Jeddah\'s premium car wash and detailing studio.',
}

const VALUES = [
  {
    icon: Star,
    title: 'Excellence',
    desc: 'We never rush. Every vehicle gets the time and attention it deserves, no exceptions.',
  },
  {
    icon: Shield,
    title: 'Trust',
    desc: 'Your car is in safe hands. We treat every vehicle as if it were our own.',
  },
  {
    icon: Zap,
    title: 'Precision',
    desc: 'Professional-grade products and trained technicians deliver results that speak for themselves.',
  },
  {
    icon: Heart,
    title: 'Passion',
    desc: 'We are car enthusiasts first. That passion drives everything we do.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-brand-black text-white">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-brand-yellow text-sm font-semibold tracking-wider uppercase mb-4">
              <div className="w-8 h-px bg-brand-yellow" />
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Built by Car
              <br />
              <span className="text-brand-yellow">Enthusiasts.</span>
            </h1>
            <p className="text-gray-400 text-xl leading-relaxed max-w-xl">
              Auto Wäsche was founded with one goal: to bring German-standard automotive care to Jeddah.
              We blend European techniques with the finest detailing products to deliver results that go beyond clean.
            </p>
          </div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-24 bg-white dark:bg-brand-black-soft">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl font-black text-brand-black dark:text-white mb-6">
                Jeddah's Most Trusted Car Wash
              </h2>
              <div className="space-y-4 text-gray-500 leading-relaxed">
                <p>
                  Since opening in Jeddah, Auto Wäsche has served hundreds of car owners who demand the best
                  for their vehicles. From daily drivers to rare supercars, every appointment receives the same
                  meticulous level of care.
                </p>
                <p>
                  Our name — Auto Wäsche — is German for "car wash," a nod to the precision and engineering
                  philosophy that defines everything we do. We don't just clean cars. We restore them.
                </p>
                <p>
                  We're open seven days a week, with late-night hours so your schedule never gets in the way
                  of giving your car the treatment it deserves.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/booking">Book an Appointment <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>

            {/* Visual */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '500+', label: 'Cars Cleaned' },
                { value: '5★', label: 'Average Rating' },
                { value: '7', label: 'Days a Week' },
                { value: '100%', label: 'Satisfaction' },
              ].map(stat => (
                <div
                  key={stat.label}
                  className="bg-brand-black dark:bg-white/5 rounded-2xl p-8 text-center border border-white/10"
                >
                  <div className="text-4xl font-black text-brand-yellow mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50 dark:bg-brand-black">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-brand-black dark:text-white mb-4">What We Stand For</h2>
            <p className="text-gray-500 max-w-md mx-auto">Four principles guide every car we touch.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {VALUES.map(value => (
              <div key={value.title} className="bg-white dark:bg-brand-black-soft rounded-2xl p-8 border border-gray-100 dark:border-white/5 text-center">
                <div className="w-14 h-14 bg-brand-yellow/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                  <value.icon className="w-7 h-7 text-brand-yellow" />
                </div>
                <h3 className="font-bold text-brand-black dark:text-white mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-yellow">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-black text-brand-black mb-4">Come See the Difference</h2>
          <p className="text-brand-black/70 mb-8 max-w-sm mx-auto">
            Book online in 2 minutes. No registration. No hassle.
          </p>
          <Button asChild size="xl" variant="secondary">
            <Link href="/booking">Book Now <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </>
  )
}
