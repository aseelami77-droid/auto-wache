'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { contactSchema, type ContactFormData } from '@/lib/validations/contact'
import { sendContactMessage } from '@/actions/contact'

export function ContactForm() {
  const [success, setSuccess] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setErrorMsg(null)
    const result = await sendContactMessage(data)
    if (result.error) {
      setErrorMsg(result.error)
    } else {
      setSuccess(true)
      reset()
    }
  }

  if (success) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold dark:text-white mb-2">Message Sent!</h3>
        <p className="text-gray-500 text-sm">We'll get back to you as soon as possible.</p>
        <Button className="mt-6" variant="outline" onClick={() => setSuccess(false)}>Send Another</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold mb-2 dark:text-white">Name *</label>
        <Input placeholder="Your name" {...register('name')} />
        {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-semibold mb-2 dark:text-white">Phone *</label>
        <Input placeholder="+966 5X XXX XXXX" type="tel" {...register('phone')} />
        {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-semibold mb-2 dark:text-white">Message *</label>
        <Textarea placeholder="How can we help you?" rows={5} {...register('message')} />
        {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
      </div>

      {errorMsg && (
        <div className="text-destructive text-sm bg-destructive/10 border border-destructive/20 rounded-lg p-3">
          {errorMsg}
        </div>
      )}

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
