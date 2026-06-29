import { createAdminClient } from '@/lib/supabase/admin'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Users, Phone } from 'lucide-react'
import Link from 'next/link'

export default async function CustomersPage() {
  const supabase = createAdminClient()
  const { data: customers } = await supabase
    .from('customers')
    .select('*')
    .order('total_spent', { ascending: false })
    .limit(200)

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
          <Users className="w-4 h-4" />
          {customers?.length ?? 0} total customers
        </div>
      </div>

      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Bookings</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Spent</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Member Since</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-white/5">
              {(customers ?? []).map(customer => (
                <tr key={customer.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-brand-yellow/10 flex items-center justify-center text-brand-yellow font-bold text-sm shrink-0">
                        {customer.full_name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-gray-900 dark:text-white">{customer.full_name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <a
                      href={`tel:${customer.phone}`}
                      className="flex items-center gap-1.5 text-gray-500 hover:text-brand-yellow transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {customer.phone}
                    </a>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="font-bold text-gray-900 dark:text-white">{customer.total_bookings}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="font-bold text-brand-yellow">{formatCurrency(customer.total_spent)}</span>
                  </td>
                  <td className="px-5 py-4 text-gray-500 dark:text-gray-400 text-xs">
                    {formatDate(customer.created_at)}
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/customers/${customer.id}`}
                      className="text-xs font-medium text-brand-yellow hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!customers?.length && (
            <div className="text-center py-16 text-gray-400">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>No customers yet. They'll appear here after bookings are made.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
