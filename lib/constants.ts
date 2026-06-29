export const SITE_NAME = 'Auto Wäsche'
export const SITE_DESCRIPTION = 'Premium car wash and detailing services in Jeddah, Saudi Arabia. Experience luxury automotive care with state-of-the-art techniques.'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://autowaesche.sa'
export const PHONE = '+966 50 535 0890'
export const WHATSAPP_NUMBER = '966505350890'
export const INSTAGRAM_URL = 'https://www.instagram.com/auto.wascheksa'
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/1FYyifCuQJVY9pfK6'
export const ADDRESS = 'Jeddah, Saudi Arabia'

export const BUSINESS_HOURS = {
  friday:    { open: '16:00', close: '02:00', label: '4:00 PM – 2:00 AM' },
  saturday:  { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
  sunday:    { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
  monday:    { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
  tuesday:   { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
  wednesday: { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
  thursday:  { open: '15:00', close: '01:00', label: '3:00 PM – 1:00 AM' },
} as const

export const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  pending:     'Pending',
  confirmed:   'Confirmed',
  in_progress: 'In Progress',
  completed:   'Completed',
  cancelled:   'Cancelled',
}

export const VEHICLE_TYPE_LABELS: Record<string, string> = {
  sedan:       'Sedan',
  suv:         'SUV',
  truck:       'Truck',
  van:         'Van',
  coupe:       'Coupe',
  convertible: 'Convertible',
  hatchback:   'Hatchback',
  wagon:       'Wagon',
  other:       'Other',
}

export const GALLERY_CATEGORY_LABELS: Record<string, string> = {
  exterior:     'Exterior',
  interior:     'Interior',
  before_after: 'Before & After',
  detailing:    'Detailing',
  other:        'Other',
}

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/booking', label: 'Book Now' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export const ADMIN_NAV_LINKS = [
  { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/admin/bookings', label: 'Bookings', icon: 'Calendar' },
  { href: '/admin/customers', label: 'Customers', icon: 'Users' },
  { href: '/admin/services', label: 'Services', icon: 'Sparkles' },
  { href: '/admin/gallery', label: 'Gallery', icon: 'Image' },
  { href: '/admin/reviews', label: 'Reviews', icon: 'Star' },
  { href: '/admin/analytics', label: 'Analytics', icon: 'BarChart3' },
  { href: '/admin/settings', label: 'Settings', icon: 'Settings' },
] as const
