'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { BookingsByDay } from '@/types/database'

interface BookingsChartProps {
  data: BookingsByDay[]
}

export function BookingsChart({ data }: BookingsChartProps) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9CA3AF' }} tickLine={false} />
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
        />
        <Line
          type="monotone"
          dataKey="count"
          stroke="#FFC107"
          strokeWidth={2.5}
          dot={{ fill: '#FFC107', r: 3 }}
          activeDot={{ r: 5 }}
          name="Bookings"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
