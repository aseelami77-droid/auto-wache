import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/admin'
import { BookingStatusBadge } from '@/components/admin/booking-status-badge'
import { formatCurrency, formatDate, formatTime } from '@/lib/utils'
import { ArrowLeft, Phone, Calendar, DollarSign } from 'lucide-react'
import type { Booking } from '@/types/database'

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createAdminClient()

  const [{ data: customer }, { data: bookings }] = await Promise.all([
    supabase.from('customers').select('*').eq('id', id).single(),
    supabase.from('bookings').select('*').eq('customer_id', id).order('preferred_date', { ascending: false }),
  ])

  if (!customer) notFound()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/admin/customers" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-yellow transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Customers
      </Link>

      {/* Profile */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-brand-yellow/10 flex items-center justify-center text-brand-yellow font-black text-2xl shrink-0">
            {customer.full_name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-gray-900 dark:text-white">{customer.full_name}</h1>
            <a href={`tel:${customer.phone}`} className="flex items-center gap-1.5 text-brand-yellow text-sm mt-1 hover:underline">
              <Phone className="w-3.5 h-3.5" /> {customer.phone}
            </a>
            <p className="text-xs text-gray-400 mt-2">Customer since {formatDate(customer.created_at)}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-white/10">
          <div className="text-center">
            <Calendar className="w-5 h-5 text-brand-yellow mx-auto mb-1" />
            <div className="text-2xl font-black text-gray-900 dark:text-white">{customer.total_bookings}</div>
            <div className="text-xs text-gray-400">Total Bookings</div>
          </div>
          <div className="text-center">
            <DollarSign className="w-5 h-5 text-brand-yellow mx-auto mb-1" />
            <div className="text-2xl font-black text-gray-900 dark:text-white">{formatCurrency(customer.total_spent)}</div>
            <div className="text-xs text-gray-400">Total Spent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-gray-900 dark:text-white">
              {customer.total_bookings > 0
                ? formatCurrency(customer.total_spent / customer.total_bookings)
                : 'N/A'}
            </div>
            <div className="text-xs text-gray-400">Avg. per Visit</div>
          </div>
        </div>
      </div>

      {/* Booking history */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5">
        <div className="p-5 border-b border-gray-100 dark:border-white/5">
          <h2 className="font-bold text-gray-900 dark:text-white">Booking History</h2>
        </div>
        <div className="divide-y divide-gray-50 dark:divide-white/5">
          {(bookings ?? []).map((booking: Booking) => (
            <div key={booking.id} className="px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">{booking.service_name}</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {booking.vehicle_brand} {booking.vehicle_model} · {formatDate(booking.preferred_date)} {formatTime(booking.preferred_time)}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookingStatusBadge status={booking.status} />
                <span className="font-bold text-gray-900 dark:text-white text-sm">{formatCurrency(booking.service_price)}</span>
              </div>
            </div>
          ))}
          {!bookings?.length && (
            <div className="text-center py-10 text-gray-400 text-sm">No bookings found.</div>
          )}
        </div>
      </div>
    </div>
  )
}
