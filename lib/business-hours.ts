import { BUSINESS_HOURS, DAY_NAMES } from './constants'

type DayKey = keyof typeof BUSINESS_HOURS

function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

function getDayKey(date: Date): DayKey {
  return DAY_NAMES[date.getDay()] as DayKey
}

export function isDateOpen(date: Date): boolean {
  const day = getDayKey(date)
  return day in BUSINESS_HOURS
}

/**
 * Returns available time slots (every 30 min) for the given date.
 * Handles midnight-crossing hours (e.g. 15:00 – 01:00 next day).
 */
export function getAvailableSlots(date: Date): string[] {
  const day = getDayKey(date)
  const hours = BUSINESS_HOURS[day]
  if (!hours) return []

  const openMin = toMinutes(hours.open)
  let closeMin = toMinutes(hours.close)

  // Midnight crossing: close time is earlier than open (e.g., 15:00 – 01:00)
  if (closeMin <= openMin) {
    closeMin += 24 * 60
  }

  const slots: string[] = []
  // Last slot is 60 min before closing to ensure service completion
  for (let t = openMin; t <= closeMin - 60; t += 30) {
    const h = Math.floor(t / 60) % 24
    const m = t % 60
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }

  return slots
}

export function isTimeSlotValid(date: Date, time: string): boolean {
  const slots = getAvailableSlots(date)
  return slots.includes(time)
}

export function getBusinessHoursForDisplay() {
  return [
    { day: 'Friday',    hours: BUSINESS_HOURS.friday.label },
    { day: 'Saturday',  hours: BUSINESS_HOURS.saturday.label },
    { day: 'Sunday',    hours: BUSINESS_HOURS.sunday.label },
    { day: 'Monday',    hours: BUSINESS_HOURS.monday.label },
    { day: 'Tuesday',   hours: BUSINESS_HOURS.tuesday.label },
    { day: 'Wednesday', hours: BUSINESS_HOURS.wednesday.label },
    { day: 'Thursday',  hours: BUSINESS_HOURS.thursday.label },
  ]
}

export function isDateInPast(date: Date): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d < today
}

// Minimum booking date: tomorrow
export function getMinBookingDate(): Date {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d
}

// Maximum booking date: 60 days out
export function getMaxBookingDate(): Date {
  const d = new Date()
  d.setDate(d.getDate() + 60)
  return d
}
