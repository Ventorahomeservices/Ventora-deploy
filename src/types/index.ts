// ─── Customer ───────────────────────────────────────────────────
export type CustomerTag = 'repeat_customer' | 'needs_follow_up' | 'vip' | 'new' | 'inactive'

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  notes: string
  tags: CustomerTag[]
  created_at: string
  updated_at: string
}

// ─── Lead ───────────────────────────────────────────────────────
export type UrgencyLevel = 'flexible' | 'within_week' | 'within_48h' | 'emergency'
export type ServiceCategory =
  | 'tv_mounting'
  | 'hidden_wiring'
  | 'smart_switches'
  | 'dimmers'
  | 'ceiling_fans'
  | 'pendant_lighting'
  | 'chandelier'
  | 'landscape_lighting'
  | 'led_upgrade'
  | 'honey_do'
  | 'other'

export interface Lead {
  id: string
  customer_name: string
  phone: string
  email: string
  address: string
  service_category: ServiceCategory
  description: string
  preferred_dates: string
  urgency: UrgencyLevel
  budget_range: string
  consent: boolean
  status: 'new' | 'contacted' | 'converted' | 'lost'
  photos: string[]
  created_at: string
  customer_id?: string
}

// ─── Estimate ───────────────────────────────────────────────────
export interface LineItem {
  id: string
  description: string
  quantity: number
  unit_price: number
  type: 'labor' | 'material' | 'trip_fee' | 'discount' | 'other'
}

export type EstimateStatus = 'draft' | 'sent' | 'approved' | 'rejected' | 'expired'

export interface Estimate {
  id: string
  estimate_number: string
  customer_id: string
  customer?: Customer
  line_items: LineItem[]
  subtotal: number
  tax_rate: number
  tax_amount: number
  discount: number
  total: number
  status: EstimateStatus
  notes: string
  valid_until: string
  terms: string
  customer_approved: boolean
  approved_at?: string
  created_at: string
  job_id?: string
}

// ─── Job ────────────────────────────────────────────────────────
export type JobStatus =
  | 'new'
  | 'quoted'
  | 'approved'
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'canceled'

export interface MaterialItem {
  id: string
  name: string
  quantity: number
  checked: boolean
}

export interface Job {
  id: string
  job_number: string
  customer_id: string
  customer?: Customer
  estimate_id?: string
  title: string
  description: string
  service_category: ServiceCategory
  status: JobStatus
  scheduled_date?: string
  arrival_window_start?: string
  arrival_window_end?: string
  completed_at?: string
  notes: string
  materials: MaterialItem[]
  before_photos: string[]
  after_photos: string[]
  created_at: string
  invoice_id?: string
}

// ─── Invoice ─────────────────────────────────────────────────────
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'void'
export type PaymentMethod = 'cash' | 'check' | 'card' | 'venmo' | 'zelle' | 'other'

export interface Invoice {
  id: string
  invoice_number: string
  customer_id: string
  customer?: Customer
  job_id?: string
  estimate_id?: string
  line_items: LineItem[]
  subtotal: number
  tax_rate: number
  tax_amount: number
  discount: number
  total: number
  amount_paid: number
  balance_due: number
  status: InvoiceStatus
  payment_method?: PaymentMethod
  payment_notes: string
  due_date: string
  paid_at?: string
  notes: string
  terms: string
  customer_signed: boolean
  created_at: string
}

// ─── Settings ────────────────────────────────────────────────────
export interface AppSettings {
  company_name: string
  tagline: string
  secondary_phrase: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  logo_url: string
  labor_rate: number
  trip_fee: number
  tax_rate: number
  default_terms: string
  review_link: string
  services: ServiceCategory[]
}

// ─── Dashboard stats ─────────────────────────────────────────────
export interface DashboardStats {
  new_leads: number
  scheduled_jobs: number
  pending_estimates: number
  unpaid_invoices: number
  completed_jobs_month: number
  monthly_revenue: number
}
