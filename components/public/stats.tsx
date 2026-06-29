'use client'

import { motion } from 'framer-motion'
import { Sparkles, Users, Star, Shield } from 'lucide-react'

const STATS = [
  { icon: Users, value: '500+', label: 'Happy Customers', desc: 'Trusted across Jeddah' },
  { icon: Star, value: '5.0', label: 'Average Rating', desc: 'Based on Google reviews' },
  { icon: Sparkles, value: '6+', label: 'Premium Services', desc: 'From basic to ceramic' },
  { icon: Shield, value: '100%', label: 'Satisfaction', desc: 'Or we redo it free' },
]

export function Stats() {
  return (
    <section className="py-20 bg-brand-yellow">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="w-6 h-6 text-brand-black/60 mx-auto mb-3" />
              <div className="text-4xl md:text-5xl font-black text-brand-black mb-1">{stat.value}</div>
              <div className="font-bold text-brand-black text-sm mb-1">{stat.label}</div>
              <div className="text-brand-black/60 text-xs">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
