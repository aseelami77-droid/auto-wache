import { Badge } from '@/components/ui/badge'
import { BOOKING_STATUS_LABELS } from '@/lib/constants'
import type { BookingStatus } from '@/types/database'

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <Badge variant={status as 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'}>
      {BOOKING_STATUS_LABELS[status] ?? status}
    </Badge>
  )
}
