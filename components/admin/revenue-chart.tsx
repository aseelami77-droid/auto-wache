'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { BookingsByService } from '@/types/database'

interface RevenueChartProps {
  data: BookingsByService[]
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis
          dataKey="service_name"
          tick={{ fontSize: 10, fill: '#9CA3AF' }}
          tickLine={false}
          interval={0}
        />
        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1F2937',
            border: '1px solid #374151',
            borderRadius: '8px',
            fontSize: '12px',
          }}
          labelStyle={{ color: '#fff' }}
          itemStyle={{ color: '#FFC107' }}
          formatter={(val) => [`SAR ${Number(val).toLocaleString()}`, 'Revenue']}
        />
        <Bar dataKey="revenue" fill="#FFC107" radius={[4, 4, 0, 0]} name="Revenue" />
      </BarChart>
    </ResponsiveContainer>
  )
}
