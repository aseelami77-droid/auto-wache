import { createAdminClient } from '@/lib/supabase/admin'
import { StatsCard } from '@/components/admin/stats-card'
import { BookingsChart } from '@/components/admin/bookings-chart'
import { RevenueChart } from '@/components/admin/revenue-chart'
import { BookingStatusBadge } from '@/components/admin/booking-status-badge'
import { formatCurrency, formatDate, formatTime } from '@/lib/utils'
import { Calendar, Users, DollarSign, Clock, TrendingUp, AlertCircle } from 'lucide-react'
import type { Booking, BookingsByDay, BookingsByService } from '@/types/database'

async function getDashboardData() {
  const supabase = createAdminClient()
  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]

  const [
    { count: todayCount },
    { count: weekCount },
    { count: monthCount },
    { count: pendingCount },
    { count: customerCount },
    { data: monthBookings },
    { data: recentBookings },
    { data: allThisMonth },
  ] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('preferred_date', today),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).gte('preferred_date', weekAgo),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).gte('preferred_date', monthStart),
    supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('customers').select('*', { count: 'exact', head: true }),
    supabase.from('bookings').select('preferred_date, service_price').gte('preferred_date', weekAgo).neq('status', 'cancelled'),
    supabase.from('bookings').select('*, service:services(name)').order('created_at', { ascending: false }).limit(8),
    supabase.from('bookings').select('service_name, service_price').gte('preferred_date', monthStart).neq('status', 'cancelled'),
  ])

  // Build bookings by day (last 7 days)
  const dayMap: Record<string, { count: number; revenue: number }> = {}
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().split('T')[0]
    dayMap[d] = { count: 0, revenue: 0 }
  }
  for (const b of monthBookings ?? []) {
    if (dayMap[b.preferred_date]) {
      dayMap[b.preferred_date].count++
      dayMap[b.preferred_date].revenue += Number(b.service_price)
    }
  }
  const bookingsByDay: BookingsByDay[] = Object.entries(dayMap).map(([date, v]) => ({
    date: date.slice(5), // MM-DD
    count: v.count,
    revenue: v.revenue,
  }))

  // Revenue by service this month
  const serviceMap: Record<string, { count: number; revenue: number }> = {}
  for (const b of allThisMonth ?? []) {
    if (!serviceMap[b.service_name]) serviceMap[b.service_name] = { count: 0, revenue: 0 }
    serviceMap[b.service_name].count++
    serviceMap[b.service_name].revenue += Number(b.service_price)
  }
  const bookingsByService: BookingsByService[] = Object.entries(serviceMap)
    .map(([service_name, v]) => ({ service_name, ...v }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 6)

  const monthRevenue = (allThisMonth ?? []).reduce((sum, b) => sum + Number(b.service_price), 0)

  return {
    todayCount: todayCount ?? 0,
    weekCount: weekCount ?? 0,
    monthCount: monthCount ?? 0,
    pendingCount: pendingCount ?? 0,
    customerCount: customerCount ?? 0,
    monthRevenue,
    bookingsByDay,
    bookingsByService,
    recentBookings: (recentBookings ?? []) as Booking[],
  }
}

export default async function AdminDashboard() {
  const data = await getDashboardData()

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Pending alert */}
      {data.pendingCount > 0 && (
        <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl p-4">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300 font-medium">
            {data.pendingCount} pending booking{data.pendingCount !== 1 ? 's' : ''} await your confirmation.
          </p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Today's Bookings"
          value={data.todayCount}
          icon={Calendar}
          subtitle="Scheduled for today"
        />
        <StatsCard
          title="This Week"
          value={data.weekCount}
          icon={TrendingUp}
          subtitle="Last 7 days"
        />
        <StatsCard
          title="This Month"
          value={data.monthCount}
          icon={Clock}
          subtitle="Current month"
        />
        <StatsCard
          title="Monthly Revenue"
          value={formatCurrency(data.monthRevenue)}
          icon={DollarSign}
          subtitle="Completed + confirmed"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatsCard title="Total Customers" value={data.customerCount} icon={Users} subtitle="All time" />
        <StatsCard title="Pending Review" value={data.pendingCount} icon={AlertCircle} subtitle="Awaiting confirmation" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-1">Bookings — Last 7 Days</h2>
          <p className="text-xs text-gray-400 mb-5">Daily appointment volume</p>
          <BookingsChart data={data.bookingsByDay} />
        </div>
        <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-1">Revenue by Service</h2>
          <p className="text-xs text-gray-400 mb-5">This month</p>
          <RevenueChart data={data.bookingsByService} />
        </div>
      </div>

      {/* Recent bookings */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5">
        <div className="p-6 border-b border-gray-100 dark:border-white/5">
          <h2 className="font-bold text-gray-900 dark:text-white">Recent Bookings</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Service</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {data.recentBookings.map(booking => (
                <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 dark:text-white">{booking.customer_name}</div>
                    <div className="text-xs text-gray-400">{booking.customer_phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-700 dark:text-gray-300">{booking.service_name}</div>
                    <div className="text-xs text-gray-400">{booking.vehicle_brand} {booking.vehicle_model}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-700 dark:text-gray-300">{formatDate(booking.preferred_date)}</div>
                    <div className="text-xs text-gray-400">{formatTime(booking.preferred_time)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(booking.service_price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.recentBookings.length === 0 && (
            <div className="text-center py-12 text-gray-400">No bookings yet.</div>
          )}
        </div>
      </div>
    </div>
  )
}
