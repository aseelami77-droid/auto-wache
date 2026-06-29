'use client'

import * as React from 'react'
import { MoreHorizontal, Check, X, Loader2, Trash2, PlayCircle, CheckCircle2 } from 'lucide-react'
import { updateBookingStatus, deleteBooking } from '@/actions/bookings'
import { useToast } from '@/hooks/use-toast'
import type { Booking, BookingStatus } from '@/types/database'

const STATUS_TRANSITIONS: Record<BookingStatus, { label: string; next: BookingStatus; icon: React.ElementType }[]> = {
  pending:     [{ label: 'Confirm', next: 'confirmed', icon: Check }, { label: 'Cancel', next: 'cancelled', icon: X }],
  confirmed:   [{ label: 'Start', next: 'in_progress', icon: PlayCircle }, { label: 'Cancel', next: 'cancelled', icon: X }],
  in_progress: [{ label: 'Complete', next: 'completed', icon: CheckCircle2 }],
  completed:   [],
  cancelled:   [{ label: 'Restore', next: 'pending', icon: Check }],
}

export function BookingActions({ booking }: { booking: Booking }) {
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const { toast } = useToast()
  const transitions = STATUS_TRANSITIONS[booking.status] ?? []

  const handleStatus = async (next: BookingStatus) => {
    setLoading(true)
    setOpen(false)
    const result = await updateBookingStatus(booking.id, next)
    if (result.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' })
    } else {
      toast({ title: 'Updated', description: `Booking marked as ${next}`, variant: 'success' })
    }
    setLoading(false)
  }

  const handleDelete = async () => {
    if (!confirm('Delete this booking? This cannot be undone.')) return
    setLoading(true)
    setOpen(false)
    const result = await deleteBooking(booking.id)
    if (result.error) {
      toast({ title: 'Error', description: result.error, variant: 'destructive' })
    } else {
      toast({ title: 'Deleted', description: 'Booking removed', variant: 'success' })
    }
    setLoading(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={loading}
        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <MoreHorizontal className="w-4 h-4" />}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-8 z-20 w-40 bg-white dark:bg-brand-black-soft rounded-xl border border-gray-200 dark:border-white/10 shadow-xl overflow-hidden">
            {transitions.map(({ label, next, icon: Icon }) => (
              <button
                key={next}
                onClick={() => handleStatus(next)}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-left"
              >
                <Icon className="w-3.5 h-3.5" /> {label}
              </button>
            ))}
            <div className="border-t border-gray-100 dark:border-white/5">
              <button
                onClick={handleDelete}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors text-left"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
