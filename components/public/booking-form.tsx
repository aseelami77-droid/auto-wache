'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Calendar, Clock, Car, User, ChevronRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { bookingSchema, type BookingFormData } from '@/lib/validations/booking'
import { getAvailableSlots, getMinBookingDate, getMaxBookingDate } from '@/lib/business-hours'
import { createBooking } from '@/actions/bookings'
import { formatCurrency, formatDuration, formatTime } from '@/lib/utils'
import { VEHICLE_TYPE_LABELS } from '@/lib/constants'
import type { Service } from '@/types/database'

interface BookingFormProps {
  services: Service[]
  defaultServiceId?: string
}

const VEHICLE_TYPES = Object.entries(VEHICLE_TYPE_LABELS) as [string, string][]
const STEPS = ['Service & Vehicle', 'Date & Time', 'Your Details', 'Confirm']

export function BookingForm({ services, defaultServiceId }: BookingFormProps) {
  const [step, setStep] = React.useState(0)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [success, setSuccess] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [availableSlots, setAvailableSlots] = React.useState<string[]>([])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      service_id: defaultServiceId ?? '',
      vehicle_type: 'sedan',
    },
  })

  const selectedServiceId = watch('service_id')
  const selectedDate = watch('preferred_date')
  const selectedTime = watch('preferred_time')

  const selectedService = services.find(s => s.id === selectedServiceId)

  // Recompute slots when date changes
  React.useEffect(() => {
    if (!selectedDate) return
    const d = new Date(selectedDate + 'T12:00:00') // avoid timezone offset issues
    const slots = getAvailableSlots(d)
    setAvailableSlots(slots)
    setValue('preferred_time', '')
  }, [selectedDate, setValue])

  const minDate = getMinBookingDate().toISOString().split('T')[0]
  const maxDate = getMaxBookingDate().toISOString().split('T')[0]

  const STEP_FIELDS: (keyof BookingFormData)[][] = [
    ['service_id', 'vehicle_brand', 'vehicle_model', 'vehicle_type'],
    ['preferred_date', 'preferred_time'],
    ['customer_name', 'customer_phone'],
  ]

  const nextStep = async () => {
    const valid = await trigger(STEP_FIELDS[step])
    if (valid) setStep(s => s + 1)
  }

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    setErrorMsg(null)

    const result = await createBooking(data)

    if (result.error) {
      setErrorMsg(result.error)
    } else {
      setSuccess(true)
    }

    setIsSubmitting(false)
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-black text-brand-black dark:text-white mb-3">Booking Confirmed!</h3>
        <p className="text-gray-500 mb-2">
          Thank you, <span className="font-semibold text-brand-black dark:text-white">{watch('customer_name')}</span>!
        </p>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto text-sm leading-relaxed">
          Your appointment for <strong>{selectedService?.name}</strong> on{' '}
          <strong>{selectedDate}</strong> at <strong>{selectedTime && formatTime(selectedTime)}</strong> has been received.
          We'll confirm via WhatsApp.
        </p>
        <Button onClick={() => { setSuccess(false); setStep(0) }} variant="outline">
          Book Another
        </Button>
      </motion.div>
    )
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {STEPS.map((label, i) => (
            <div key={i} className="flex items-center gap-1 text-xs">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                i < step ? 'bg-green-500 text-white' :
                i === step ? 'bg-brand-yellow text-brand-black' :
                'bg-gray-200 dark:bg-white/10 text-gray-400'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`hidden sm:block ${i === step ? 'text-brand-black dark:text-white font-medium' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand-yellow rounded-full"
            animate={{ width: `${((step) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {/* STEP 0: Service & Vehicle */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">Service *</label>
                <div className="grid gap-3">
                  {services.map(service => (
                    <label
                      key={service.id}
                      className={`relative flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedServiceId === service.id
                          ? 'border-brand-yellow bg-brand-yellow/5'
                          : 'border-gray-200 dark:border-white/10 hover:border-brand-yellow/40'
                      }`}
                    >
                      <input
                        type="radio"
                        value={service.id}
                        {...register('service_id')}
                        className="mt-1 accent-yellow-400"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold dark:text-white">{service.name}</span>
                          <span className="text-brand-yellow font-black">{formatCurrency(service.price)}</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">{service.description.slice(0, 80)}…</div>
                        <div className="text-xs text-gray-400 mt-1">{formatDuration(service.duration_minutes)}</div>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.service_id && <p className="text-destructive text-xs mt-1">{errors.service_id.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 dark:text-white">Vehicle Brand *</label>
                  <Input placeholder="e.g. Toyota" {...register('vehicle_brand')} />
                  {errors.vehicle_brand && <p className="text-destructive text-xs mt-1">{errors.vehicle_brand.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 dark:text-white">Vehicle Model *</label>
                  <Input placeholder="e.g. Camry" {...register('vehicle_model')} />
                  {errors.vehicle_model && <p className="text-destructive text-xs mt-1">{errors.vehicle_model.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">Vehicle Type *</label>
                <Select onValueChange={v => setValue('vehicle_type', v as BookingFormData['vehicle_type'])} defaultValue="sedan">
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {VEHICLE_TYPES.map(([value, label]) => (
                      <SelectItem key={value} value={value}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </motion.div>
          )}

          {/* STEP 1: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Preferred Date *
                </label>
                <Input
                  type="date"
                  min={minDate}
                  max={maxDate}
                  {...register('preferred_date')}
                />
                {errors.preferred_date && <p className="text-destructive text-xs mt-1">{errors.preferred_date.message}</p>}
                <p className="text-xs text-gray-400 mt-2">Business is open Friday 4PM–2AM · Sat–Thu 3PM–1AM</p>
              </div>

              {selectedDate && (
                <div>
                  <label className="block text-sm font-semibold mb-2 dark:text-white">
                    <Clock className="inline w-4 h-4 mr-1" />
                    Preferred Time *
                  </label>
                  {availableSlots.length === 0 ? (
                    <div className="text-sm text-gray-500 bg-gray-50 dark:bg-white/5 rounded-xl p-4 text-center">
                      No available slots for this date. Please select another day.
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableSlots.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setValue('preferred_time', slot)}
                          className={`py-2.5 px-2 text-sm font-medium rounded-lg border-2 transition-all ${
                            selectedTime === slot
                              ? 'border-brand-yellow bg-brand-yellow text-brand-black'
                              : 'border-gray-200 dark:border-white/10 hover:border-brand-yellow/40 dark:text-white'
                          }`}
                        >
                          {formatTime(slot)}
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.preferred_time && <p className="text-destructive text-xs mt-1">{errors.preferred_time.message}</p>}
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 2: Customer Details */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">
                  <User className="inline w-4 h-4 mr-1" />
                  Your Name *
                </label>
                <Input placeholder="Full name" {...register('customer_name')} />
                {errors.customer_name && <p className="text-destructive text-xs mt-1">{errors.customer_name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">Phone Number *</label>
                <Input placeholder="+966 5X XXX XXXX" type="tel" {...register('customer_phone')} />
                {errors.customer_phone && <p className="text-destructive text-xs mt-1">{errors.customer_phone.message}</p>}
                <p className="text-xs text-gray-400 mt-1">We'll confirm your booking via WhatsApp</p>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 dark:text-white">Notes (optional)</label>
                <Textarea
                  placeholder="Any special requests or notes about your vehicle..."
                  rows={3}
                  {...register('notes')}
                />
              </div>
            </motion.div>
          )}

          {/* STEP 3: Review & Submit */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h3 className="font-bold dark:text-white text-lg">Review Your Booking</h3>
              <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-5 space-y-3">
                {[
                  { label: 'Service', value: selectedService?.name },
                  { label: 'Price', value: selectedService ? formatCurrency(selectedService.price) : '' },
                  { label: 'Vehicle', value: `${watch('vehicle_brand')} ${watch('vehicle_model')} (${watch('vehicle_type')})` },
                  { label: 'Date', value: selectedDate },
                  { label: 'Time', value: selectedTime ? formatTime(selectedTime) : '' },
                  { label: 'Name', value: watch('customer_name') },
                  { label: 'Phone', value: watch('customer_phone') },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between text-sm">
                    <span className="text-gray-500 shrink-0 mr-4">{label}</span>
                    <span className="font-medium dark:text-white text-right">{value}</span>
                  </div>
                ))}
              </div>

              {errorMsg && (
                <div className="bg-destructive/10 text-destructive border border-destructive/20 rounded-xl p-4 text-sm">
                  {errorMsg}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100 dark:border-white/10">
          {step > 0 ? (
            <Button type="button" variant="ghost" onClick={() => setStep(s => s - 1)}>
              Back
            </Button>
          ) : <div />}

          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={nextStep}>
              Continue <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Confirming...</>
              ) : (
                <>Confirm Booking <CheckCircle2 className="w-4 h-4" /></>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
