export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
export type GalleryCategory = 'exterior' | 'interior' | 'before_after' | 'detailing' | 'other'
export type VehicleType = 'sedan' | 'suv' | 'truck' | 'van' | 'coupe' | 'convertible' | 'hatchback' | 'wagon' | 'other'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: 'admin' | 'superadmin'
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  name: string
  name_ar: string | null
  description: string
  description_ar: string | null
  price: number
  duration_minutes: number
  image_url: string | null
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  full_name: string
  phone: string
  total_bookings: number
  total_spent: number
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  customer_id: string | null
  service_id: string
  customer_name: string
  customer_phone: string
  vehicle_brand: string
  vehicle_model: string
  vehicle_type: VehicleType
  preferred_date: string
  preferred_time: string
  status: BookingStatus
  notes: string | null
  service_name: string
  service_price: number
  created_at: string
  updated_at: string
  // joined
  service?: Service
  customer?: Customer
}

export interface GalleryImage {
  id: string
  title: string | null
  image_url: string
  category: GalleryCategory
  is_featured: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  customer_name: string
  customer_phone: string | null
  rating: number
  comment: string
  is_approved: boolean
  is_featured: boolean
  created_at: string
  updated_at: string
}

export interface Setting {
  id: string
  key: string
  value: string | null
  created_at: string
  updated_at: string
}

export interface BusinessSettings {
  business_name: string
  phone: string
  instagram: string
  google_maps: string
  address: string
  logo_url: string | null
  primary_color: string
  hours_friday: string
  hours_saturday: string
  hours_sunday: string
  hours_monday: string
  hours_tuesday: string
  hours_wednesday: string
  hours_thursday: string
}

// Analytics types
export interface DashboardStats {
  todayBookings: number
  weekBookings: number
  monthBookings: number
  monthRevenue: number
  pendingBookings: number
  totalCustomers: number
}

export interface BookingsByDay {
  date: string
  count: number
  revenue: number
}

export interface BookingsByService {
  service_name: string
  count: number
  revenue: number
}
