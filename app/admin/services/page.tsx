import Image from 'next/image'
import { createAdminClient } from '@/lib/supabase/admin'
import { formatCurrency, formatDuration } from '@/lib/utils'
import { ServiceFormDialog } from './service-form-dialog'
import { ServiceActionsClient } from './service-actions'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function ServicesPage() {
  const supabase = createAdminClient()
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('sort_order')

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{services?.length ?? 0} services</p>
        <ServiceFormDialog mode="create" trigger={<Button size="sm">+ Add Service</Button>} />
      </div>

      <div className="grid gap-4">
        {(services ?? []).map(service => (
          <div
            key={service.id}
            className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-5 flex items-center gap-5"
          >
            {/* Image or placeholder */}
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-yellow/10 shrink-0">
              {service.image_url ? (
                <Image src={service.image_url} alt={service.name} width={64} height={64} className="object-cover w-full h-full" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-brand-yellow/50" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-gray-900 dark:text-white">{service.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${service.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {service.is_active ? 'Active' : 'Hidden'}
                </span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-1">{service.description}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                <span className="font-bold text-brand-yellow">{formatCurrency(service.price)}</span>
                <span>{formatDuration(service.duration_minutes)}</span>
                <span>Order: {service.sort_order}</span>
              </div>
            </div>

            <ServiceActionsClient service={service} />
          </div>
        ))}
        {!services?.length && (
          <div className="text-center py-16 text-gray-400 bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5">
            <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No services yet. Add your first service above.</p>
          </div>
        )}
      </div>
    </div>
  )
}
