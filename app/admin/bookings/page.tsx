import * as React from 'react'
import { createAdminClient } from '@/lib/supabase/admin'
import { BookingStatusBadge } from '@/components/admin/booking-status-badge'
import { BookingActions } from './booking-actions'
import { formatCurrency, formatDate, formatTime, formatDateTime } from '@/lib/utils'
import { VEHICLE_TYPE_LABELS } from '@/lib/constants'
import type { Booking, BookingStatus } from '@/types/database'

const STATUS_OPTIONS: { value: BookingStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

interface BookingsPageProps {
  searchParams: Promise<{ status?: string; q?: string }>
}

export default async function BookingsPage({ searchParams }: BookingsPageProps) {
  const { status, q } = await searchParams
  const supabase = createAdminClient()

  let query = supabase
    .from('bookings')
    .select('*')
    .order('preferred_date', { ascending: false })
    .order('created_at', { ascending: false })

  if (status && status !== 'all') {
    query = query.eq('status', status)
  }
  if (q) {
    query = query.or(`customer_name.ilike.%${q}%,customer_phone.ilike.%${q}%,service_name.ilike.%${q}%`)
  }

  const { data: bookings } = await query.limit(100)

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <form className="flex-1 min-w-0">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search by name, phone, or service..."
            className="w-full max-w-xs h-9 px-3 text-sm rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-brand-black-soft text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-yellow/50"
          />
          <input type="hidden" name="status" value={status ?? 'all'} />
        </form>
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_OPTIONS.map(opt => (
            <a
              key={opt.value}
              href={`/admin/bookings?status=${opt.value}${q ? `&q=${q}` : ''}`}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                (status === opt.value || (!status && opt.value === 'all'))
                  ? 'bg-brand-yellow text-brand-black'
                  : 'bg-white dark:bg-brand-black-soft border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-brand-yellow/40'
              }`}
            >
              {opt.label}
            </a>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Service</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vehicle</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {(bookings ?? []).map(booking => (
                <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-gray-900 dark:text-white">{booking.customer_name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{booking.customer_phone}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-gray-700 dark:text-gray-200">{booking.service_name}</div>
                  </td>
                  <td className="px-5 py-4 text-gray-500 dark:text-gray-400">
                    <div>{booking.vehicle_brand} {booking.vehicle_model}</div>
                    <div className="text-xs">{VEHICLE_TYPE_LABELS[booking.vehicle_type]}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-gray-700 dark:text-gray-200">{formatDate(booking.preferred_date)}</div>
                    <div className="text-xs text-gray-400">{formatTime(booking.preferred_time)}</div>
                  </td>
                  <td className="px-5 py-4">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                  <td className="px-5 py-4 text-right font-bold text-gray-900 dark:text-white">
                    {formatCurrency(booking.service_price)}
                  </td>
                  <td className="px-5 py-4">
                    <BookingActions booking={booking as Booking} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!bookings?.length && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg font-medium mb-1">No bookings found</p>
              <p className="text-sm">Adjust your filters or wait for new bookings.</p>
            </div>
          )}
        </div>
        <div className="px-5 py-3 border-t border-gray-100 dark:border-white/5 text-xs text-gray-400">
          {bookings?.length ?? 0} booking{bookings?.length !== 1 ? 's' : ''} shown
        </div>
      </div>
    </div>
  )
}
