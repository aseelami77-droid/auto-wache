import Link from 'next/link'
import Image from 'next/image'
import { Clock, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDuration } from '@/lib/utils'
import type { Service } from '@/types/database'

interface ServiceCardProps {
  service: Service
  variant?: 'default' | 'compact'
}

export function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  if (variant === 'compact') {
    return (
      <div className="group relative bg-brand-black-soft rounded-xl overflow-hidden border border-white/5 hover:border-brand-yellow/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-yellow/5">
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-white font-bold text-lg group-hover:text-brand-yellow transition-colors">
              {service.name}
            </h3>
            <span className="text-brand-yellow font-black text-lg ml-2 shrink-0">
              {formatCurrency(service.price)}
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{service.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-gray-500 text-xs">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatDuration(service.duration_minutes)}</span>
            </div>
            <Button asChild size="sm" variant="outline" className="h-8 text-xs">
              <Link href={`/booking?service=${service.id}`}>Book</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative bg-white dark:bg-brand-black-soft rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 hover:border-brand-yellow/30 shadow-sm hover:shadow-xl hover:shadow-brand-yellow/10 transition-all duration-300">
      {/* Image */}
      <div className="relative h-52 bg-gradient-to-br from-brand-yellow/10 to-brand-black overflow-hidden">
        {service.image_url ? (
          <Image
            src={service.image_url}
            alt={service.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-brand-yellow/20 flex items-center justify-center">
              <span className="text-brand-yellow text-2xl font-black">AW</span>
            </div>
          </div>
        )}
        <div className="absolute inset-0 gradient-overlay opacity-60" />
        {/* Price badge */}
        <div className="absolute top-4 right-4 bg-brand-yellow text-brand-black font-black text-sm px-3 py-1.5 rounded-full shadow-lg">
          {formatCurrency(service.price)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-brand-yellow transition-colors dark:text-white">
          {service.name}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
          {service.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-gray-400 text-sm">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(service.duration_minutes)}</span>
          </div>
          <Button asChild size="sm">
            <Link href={`/booking?service=${service.id}`}>
              Book Now <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
