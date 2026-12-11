import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Customer {
  id: string;
  phone: string;
  name?: string;
  created_at: string;
}

export interface Driver {
  id: string;
  phone: string;
  name: string;
  vehicle_type?: string;
  vehicle_number?: string;
  vehicle_model?: string;
  rating: number;
  total_rides: number;
  is_available: boolean;
  is_verified: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  customer_id?: string;
  driver_id?: string;
  pickup_location: string;
  drop_location: string;
  fare?: number;
  distance_km?: number;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  payment_mode: string;
  payment_status: string;
  rating_given?: number;
  review?: string;
  created_at: string;
  completed_at?: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  customer_role?: string;
  customer_image?: string;
  quote: string;
  rating: number;
  is_approved: boolean;
  created_at: string;
}

// API functions
export const db = {
  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_approved', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Drivers
  async getDrivers(): Promise<Driver[]> {
    const { data, error } = await supabase
      .from('drivers')
      .select('*')
      .eq('is_verified', true)
      .order('rating', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Bookings
  async createBooking(booking: Partial<Booking>): Promise<Booking> {
    const { data, error } = await supabase
      .from('bookings')
      .insert(booking)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getBooking(id: string): Promise<Booking | null> {
    const { data, error } = await supabase
      .from('bookings')
      .select('*, customer:customers(*), driver:drivers(*)')
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  // Driver Application
  async applyDriver(driver: Partial<Driver>): Promise<Driver> {
    const { data, error } = await supabase
      .from('drivers')
      .insert(driver)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Contact / Feedback
  async submitFeedback(feedback: { customer_name: string; customer_role?: string; quote: string; rating: number }): Promise<Testimonial> {
    const { data, error } = await supabase
      .from('testimonials')
      .insert(feedback)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
