'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { settingsSchema, type SettingsFormData } from '@/lib/validations/settings'
import { updateSettings, uploadLogo } from '@/actions/settings'
import { useToast } from '@/hooks/use-toast'
import type { BusinessSettings } from '@/types/database'
import * as React from 'react'

const HOUR_FIELDS: { key: keyof SettingsFormData; label: string }[] = [
  { key: 'hours_friday', label: 'Friday' },
  { key: 'hours_saturday', label: 'Saturday' },
  { key: 'hours_sunday', label: 'Sunday' },
  { key: 'hours_monday', label: 'Monday' },
  { key: 'hours_tuesday', label: 'Tuesday' },
  { key: 'hours_wednesday', label: 'Wednesday' },
  { key: 'hours_thursday', label: 'Thursday' },
]

export function SettingsForm({ defaultValues }: { defaultValues: BusinessSettings }) {
  const { toast } = useToast()
  const [logoFile, setLogoFile] = React.useState<File | null>(null)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues,
  })

  const onSubmit = async (data: SettingsFormData) => {
    const result = await updateSettings(data)
    if (result.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' })
    } else {
      toast({ title: 'Settings saved', variant: 'success' })
    }

    if (logoFile) {
      const fd = new FormData()
      fd.append('file', logoFile)
      const logoResult = await uploadLogo(fd)
      if (logoResult.error) {
        toast({ title: 'Logo upload failed', description: logoResult.error, variant: 'destructive' })
      } else {
        toast({ title: 'Logo updated', variant: 'success' })
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Business info */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Business Info</h3>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Business Name</label>
          <Input {...register('business_name')} />
          {errors.business_name && <p className="text-destructive text-xs mt-1">{errors.business_name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Phone</label>
          <Input {...register('phone')} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Address</label>
          <Input {...register('address')} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Instagram URL</label>
          <Input {...register('instagram')} placeholder="https://instagram.com/..." />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Google Maps URL</label>
          <Input {...register('google_maps')} placeholder="https://maps.app.goo.gl/..." />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Brand Color</label>
          <div className="flex gap-2 items-center">
            <input type="color" {...register('primary_color')} className="w-10 h-10 rounded cursor-pointer border-0 bg-transparent" />
            <Input {...register('primary_color')} className="w-32 font-mono text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Logo</label>
          <input
            type="file"
            accept="image/*"
            onChange={e => setLogoFile(e.target.files?.[0] ?? null)}
            className="text-sm text-gray-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-brand-yellow file:text-brand-black file:font-semibold file:text-xs cursor-pointer"
          />
        </div>
      </div>

      <div className="border-t border-gray-100 dark:border-white/10" />

      {/* Business hours */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Business Hours</h3>
        <p className="text-xs text-gray-400">Format: HH:MM-HH:MM (24h). For midnight-crossing hours e.g. 15:00-01:00</p>
        {HOUR_FIELDS.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-4">
            <label className="w-28 text-sm font-medium text-gray-700 dark:text-gray-300 shrink-0">{label}</label>
            <Input {...register(key)} className="font-mono text-sm max-w-xs" placeholder="15:00-01:00" />
          </div>
        ))}
      </div>

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Save Settings
      </Button>
    </form>
  )
}
