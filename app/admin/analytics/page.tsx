import { createAdminClient } from '@/lib/supabase/admin'
import { BookingsChart } from '@/components/admin/bookings-chart'
import { RevenueChart } from '@/components/admin/revenue-chart'
import { StatsCard } from '@/components/admin/stats-card'
import { formatCurrency } from '@/lib/utils'
import { TrendingUp, DollarSign, Users, Calendar } from 'lucide-react'
import type { BookingsByDay, BookingsByService } from '@/types/database'

async function getAnalytics() {
  const supabase = createAdminClient()
  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 86400000).toISOString().split('T')[0]
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
  const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().split('T')[0]

  const [
    { data: last30Days },
    { data: thisMonth },
    { data: lastMonth },
    { data: topCustomers },
  ] = await Promise.all([
    supabase.from('bookings').select('preferred_date, service_price, service_name').gte('preferred_date', thirtyDaysAgo).neq('status', 'cancelled'),
    supabase.from('bookings').select('service_price').gte('preferred_date', monthStart).eq('status', 'completed'),
    supabase.from('bookings').select('service_price').gte('preferred_date', prevMonthStart).lt('preferred_date', monthStart).eq('status', 'completed'),
    supabase.from('customers').select('full_name, total_spent, total_bookings').order('total_spent', { ascending: false }).limit(5),
  ])

  // Build daily chart data
  const dayMap: Record<string, { count: number; revenue: number }> = {}
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000).toISOString().split('T')[0]
    dayMap[d] = { count: 0, revenue: 0 }
  }
  for (const b of last30Days ?? []) {
    if (dayMap[b.preferred_date]) {
      dayMap[b.preferred_date].count++
      dayMap[b.preferred_date].revenue += Number(b.service_price)
    }
  }
  const bookingsByDay: BookingsByDay[] = Object.entries(dayMap).map(([date, v]) => ({
    date: date.slice(5),
    count: v.count,
    revenue: v.revenue,
  })).filter((_, i) => i % 3 === 0) // show every 3rd day to avoid crowding

  // Revenue by service
  const serviceMap: Record<string, { count: number; revenue: number }> = {}
  for (const b of last30Days ?? []) {
    if (!serviceMap[b.service_name]) serviceMap[b.service_name] = { count: 0, revenue: 0 }
    serviceMap[b.service_name].count++
    serviceMap[b.service_name].revenue += Number(b.service_price)
  }
  const bookingsByService: BookingsByService[] = Object.entries(serviceMap)
    .map(([service_name, v]) => ({ service_name, ...v }))
    .sort((a, b) => b.revenue - a.revenue)

  const thisMonthRevenue = (thisMonth ?? []).reduce((s, b) => s + Number(b.service_price), 0)
  const lastMonthRevenue = (lastMonth ?? []).reduce((s, b) => s + Number(b.service_price), 0)
  const revenueGrowth = lastMonthRevenue > 0
    ? Math.round(((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100)
    : 0

  const last30Revenue = (last30Days ?? []).reduce((s, b) => s + Number(b.service_price), 0)
  const last30Count = last30Days?.length ?? 0

  return { bookingsByDay, bookingsByService, thisMonthRevenue, lastMonthRevenue, revenueGrowth, last30Revenue, last30Count, topCustomers }
}

export default async function AnalyticsPage() {
  const data = await getAnalytics()

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="This Month Revenue"
          value={formatCurrency(data.thisMonthRevenue)}
          icon={DollarSign}
          trend={data.lastMonthRevenue > 0 ? { value: data.revenueGrowth, label: 'vs last month' } : undefined}
        />
        <StatsCard title="Last Month Revenue" value={formatCurrency(data.lastMonthRevenue)} icon={TrendingUp} />
        <StatsCard title="Last 30 Days Bookings" value={data.last30Count} icon={Calendar} />
        <StatsCard title="Last 30 Days Revenue" value={formatCurrency(data.last30Revenue)} icon={DollarSign} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-1">Bookings — Last 30 Days</h2>
          <p className="text-xs text-gray-400 mb-5">Daily volume (every 3rd day shown)</p>
          <BookingsChart data={data.bookingsByDay} />
        </div>
        <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-1">Revenue by Service</h2>
          <p className="text-xs text-gray-400 mb-5">Last 30 days</p>
          <RevenueChart data={data.bookingsByService} />
        </div>
      </div>

      {/* Top Customers */}
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-white/5">
          <h2 className="font-bold text-gray-900 dark:text-white">Top Customers by Revenue</h2>
        </div>
        <div className="divide-y divide-gray-50 dark:divide-white/5">
          {(data.topCustomers ?? []).map((customer, i) => (
            <div key={customer.full_name} className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-gray-400 w-5">#{i + 1}</span>
                <div className="w-8 h-8 rounded-full bg-brand-yellow/10 flex items-center justify-center text-brand-yellow font-bold text-xs">
                  {customer.full_name.charAt(0)}
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{customer.full_name}</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <span className="text-gray-400">{customer.total_bookings} visits</span>
                <span className="font-bold text-brand-yellow">{formatCurrency(customer.total_spent)}</span>
              </div>
            </div>
          ))}
          {!data.topCustomers?.length && (
            <div className="text-center py-10 text-gray-400 text-sm">No customer data yet.</div>
          )}
        </div>
      </div>
    </div>
  )
}
