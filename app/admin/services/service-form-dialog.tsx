'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { serviceSchema, type ServiceFormData } from '@/lib/validations/service'
import { createService, updateService, uploadServiceImage } from '@/actions/services'
import { useToast } from '@/hooks/use-toast'
import type { Service } from '@/types/database'

interface ServiceFormDialogProps {
  mode: 'create' | 'edit'
  service?: Service
  trigger: React.ReactNode
}

export function ServiceFormDialog({ mode, service, trigger }: ServiceFormDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [imageFile, setImageFile] = React.useState<File | null>(null)
  const { toast } = useToast()

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema) as any,
    defaultValues: service ? {
      name: service.name,
      description: service.description,
      price: service.price,
      duration_minutes: service.duration_minutes,
      is_active: service.is_active,
      sort_order: service.sort_order,
    } : { is_active: true, sort_order: 0 },
  })

  const onSubmit = async (data: ServiceFormData) => {
    let imageUrl: string | undefined

    if (imageFile) {
      const fd = new FormData()
      fd.append('file', imageFile)
      const uploadResult = await uploadServiceImage(fd)
      if (uploadResult.error) {
        toast({ title: 'Upload failed', description: uploadResult.error, variant: 'destructive' })
        return
      }
      imageUrl = uploadResult.url
    }

    const result = mode === 'create'
      ? await createService(data, imageUrl)
      : await updateService(service!.id, data, imageUrl)

    if (result.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' })
    } else {
      toast({ title: mode === 'create' ? 'Service created' : 'Service updated', variant: 'success' })
      setOpen(false)
      reset()
      setImageFile(null)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{mode === 'create' ? 'Add Service' : 'Edit Service'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Service Name *</label>
            <Input placeholder="e.g. Premium Wash" {...register('name')} />
            {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Description *</label>
            <Textarea rows={3} placeholder="Describe what's included..." {...register('description')} />
            {errors.description && <p className="text-destructive text-xs mt-1">{errors.description.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Price (SAR) *</label>
              <Input type="number" min="0" step="0.01" {...register('price')} />
              {errors.price && <p className="text-destructive text-xs mt-1">{errors.price.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Duration (minutes) *</label>
              <Input type="number" min="15" step="15" {...register('duration_minutes')} />
              {errors.duration_minutes && <p className="text-destructive text-xs mt-1">{errors.duration_minutes.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Sort Order</label>
              <Input type="number" min="0" {...register('sort_order')} />
            </div>
            <div className="flex items-center gap-2 pt-7">
              <input type="checkbox" id="is_active" {...register('is_active')} className="w-4 h-4 accent-yellow-400" />
              <label htmlFor="is_active" className="text-sm font-medium">Visible to customers</label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Service Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => setImageFile(e.target.files?.[0] ?? null)}
              className="text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand-yellow file:text-brand-black file:font-semibold file:text-xs cursor-pointer"
            />
            {service?.image_url && !imageFile && (
              <p className="text-xs text-gray-400 mt-1">Current image will be kept unless you upload a new one.</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === 'create' ? 'Create Service' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
