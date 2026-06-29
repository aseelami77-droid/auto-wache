'use client'

import * as React from 'react'
import { Pencil, Trash2, Eye, EyeOff } from 'lucide-react'
import { ServiceFormDialog } from './service-form-dialog'
import { deleteService, toggleServiceVisibility } from '@/actions/services'
import { useToast } from '@/hooks/use-toast'
import { Button } from '@/components/ui/button'
import type { Service } from '@/types/database'

export function ServiceActionsClient({ service }: { service: Service }) {
  const { toast } = useToast()

  const handleDelete = async () => {
    if (!confirm('Delete this service?')) return
    const result = await deleteService(service.id)
    if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
    else toast({ title: 'Deleted', variant: 'success' })
  }

  const handleToggle = async () => {
    const result = await toggleServiceVisibility(service.id, !service.is_active)
    if (result.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleToggle}
        className="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
        title={service.is_active ? 'Hide service' : 'Show service'}
      >
        {service.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
      <ServiceFormDialog
        mode="edit"
        service={service}
        trigger={
          <button className="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            <Pencil className="w-4 h-4" />
          </button>
        }
      />
      <button
        onClick={handleDelete}
        className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )
}
