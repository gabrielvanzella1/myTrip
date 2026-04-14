/**
 * Tipos TypeScript para o projeto
 */

export interface User {
  id: number
  name: string
  email: string
  type: 'client' | 'agency' | 'admin'
  avatar?: string
  bio?: string
  phone?: string
  created_at: string
}

export interface Agency {
  id: number
  name: string
  email: string
  phone: string
  description?: string
  logo_url?: string
  website?: string
  rating?: number
  total_trips?: number
  established_year?: number
  city?: string
  created_at: string
  updated_at: string
}

export interface Trip {
  id: number
  agency_id: number
  agency?: Agency
  title: string
  description: string
  destination: string
  departure_date: string
  return_date: string
  price: number
  max_people: number
  current_people: number
  image_url?: string
  status: 'active' | 'cancelled' | 'completed'
  itinerary?: Day[]
  created_at: string
  updated_at: string
}

export interface Day {
  day: number
  title: string
  description: string
  activities: string[]
}

export interface Booking {
  id: number
  user_id: number
  trip_id: number
  status: 'pending' | 'confirmed' | 'cancelled'
  quantity: number
  total_price: number
  payment_id?: number
  created_at: string
  updated_at: string
}

export interface Payment {
  id: number
  booking_id: number
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method: string
  payment_id?: string // ID do gateway de pagamento
  created_at: string
  updated_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
