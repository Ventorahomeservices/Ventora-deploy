import type {
  Customer, Lead, Estimate, Job, Invoice, AppSettings, DashboardStats
} from '@/types'

export const mockCustomers: Customer[] = [
  {
    id: 'c1', name: 'Marcus Williams', phone: '(832) 555-0142', email: 'marcus.w@email.com',
    address: '4521 Cypress Creek Pkwy', city: 'Houston', state: 'TX', zip: '77068',
    notes: 'Prefers morning appointments. Has large dog — text before arriving.',
    tags: ['vip', 'repeat_customer'], created_at: '2024-10-15T10:00:00Z', updated_at: '2025-04-01T08:00:00Z'
  },
  {
    id: 'c2', name: 'Priya Nair', phone: '(713) 555-0289', email: 'priya.nair@gmail.com',
    address: '8803 Barker Cypress Rd', city: 'Cypress', state: 'TX', zip: '77433',
    notes: 'New build — smart home setup. Very particular about cable management.',
    tags: ['new'], created_at: '2025-02-20T14:00:00Z', updated_at: '2025-04-10T09:00:00Z'
  },
  {
    id: 'c3', name: 'Derek & Shannon Cole', phone: '(281) 555-0374', email: 'dcole@realty.com',
    address: '1102 Fairfield Park Dr', city: 'Katy', state: 'TX', zip: '77494',
    notes: 'Real estate investor — multiple properties. Good referral source.',
    tags: ['vip', 'repeat_customer'], created_at: '2024-08-05T11:00:00Z', updated_at: '2025-03-20T16:00:00Z'
  },
  {
    id: 'c4', name: 'Angela Torres', phone: '(832) 555-0501', email: 'angel.torres22@yahoo.com',
    address: '5700 Westheimer Rd #412', city: 'Houston', state: 'TX', zip: '77057',
    notes: '', tags: ['needs_follow_up'], created_at: '2025-04-02T09:00:00Z', updated_at: '2025-04-02T09:00:00Z'
  },
]

export const mockLeads: Lead[] = [
  {
    id: 'l1', customer_name: 'James Okafor', phone: '(713) 555-0622', email: 'jokafor@gmail.com',
    address: '3344 Bellaire Blvd, Houston TX 77025', service_category: 'ceiling_fans',
    description: 'Need 3 ceiling fans installed in bedrooms. Have all fixtures already.',
    preferred_dates: 'Weekends preferred', urgency: 'within_week', budget_range: '$200–$350',
    consent: true, status: 'new', photos: [], created_at: '2025-05-20T15:00:00Z'
  },
  {
    id: 'l2', customer_name: 'Linda Park', phone: '(832) 555-0711', email: 'lpark.home@icloud.com',
    address: '9201 Katy Freeway, Houston TX 77024', service_category: 'tv_mounting',
    description: 'Mount 75" TV above fireplace. Need wires hidden in wall.',
    preferred_dates: 'Any day next week', urgency: 'flexible', budget_range: '$300–$500',
    consent: true, status: 'new', photos: [], created_at: '2025-05-21T09:30:00Z'
  },
  {
    id: 'l3', customer_name: 'Robert Stanton', phone: '(281) 555-0844', email: 'rstanton@outlook.com',
    address: '672 Memorial Dr, Katy TX 77493', service_category: 'smart_switches',
    description: 'Want Lutron smart switches throughout house. ~12 switches total.',
    preferred_dates: 'ASAP', urgency: 'within_48h', budget_range: '$800–$1200',
    consent: true, status: 'contacted', photos: [], created_at: '2025-05-19T11:00:00Z'
  },
]

export const mockEstimates: Estimate[] = [
  {
    id: 'e1', estimate_number: 'EST-2025-031', customer_id: 'c1', customer: mockCustomers[0],
    line_items: [
      { id: 'li1', description: 'TV Mounting (65")', quantity: 1, unit_price: 150, type: 'labor' },
      { id: 'li2', description: 'In-wall wire concealment kit', quantity: 1, unit_price: 45, type: 'material' },
      { id: 'li3', description: 'Trip fee', quantity: 1, unit_price: 50, type: 'trip_fee' },
    ],
    subtotal: 245, tax_rate: 8.25, tax_amount: 20.21, discount: 0, total: 265.21,
    status: 'sent', notes: 'Includes 1 outlet relocation if needed.',
    valid_until: '2025-06-10', terms: '', customer_approved: false,
    created_at: '2025-05-18T10:00:00Z'
  },
  {
    id: 'e2', estimate_number: 'EST-2025-032', customer_id: 'c2', customer: mockCustomers[1],
    line_items: [
      { id: 'li4', description: 'Smart switch installation (per switch)', quantity: 12, unit_price: 75, type: 'labor' },
      { id: 'li5', description: 'Lutron Caseta switches (customer-supplied)', quantity: 12, unit_price: 0, type: 'material' },
      { id: 'li6', description: 'Trip fee', quantity: 1, unit_price: 50, type: 'trip_fee' },
      { id: 'li7', description: 'Loyalty discount', quantity: 1, unit_price: -50, type: 'discount' },
    ],
    subtotal: 900, tax_rate: 8.25, tax_amount: 74.25, discount: 50, total: 924.25,
    status: 'approved', notes: '', valid_until: '2025-06-01',
    terms: '', customer_approved: true, approved_at: '2025-05-20T14:00:00Z',
    created_at: '2025-05-15T11:00:00Z'
  },
]

export const mockJobs: Job[] = [
  {
    id: 'j1', job_number: 'JOB-2025-019', customer_id: 'c3', customer: mockCustomers[2],
    title: 'Ceiling Fan Installation (3 fans)', service_category: 'ceiling_fans',
    description: 'Install 3 customer-supplied ceiling fans in master, guest, and office.',
    status: 'scheduled', scheduled_date: '2025-05-24',
    arrival_window_start: '9:00 AM', arrival_window_end: '11:00 AM',
    notes: 'Customer will be home. Park in driveway. Code is 1847.',
    materials: [
      { id: 'm1', name: 'Wire nuts (pack)', quantity: 1, checked: true },
      { id: 'm2', name: 'Brace kit (if needed)', quantity: 2, checked: false },
      { id: 'm3', name: 'Electrical tape', quantity: 1, checked: true },
    ],
    before_photos: [], after_photos: [], created_at: '2025-05-16T09:00:00Z'
  },
  {
    id: 'j2', job_number: 'JOB-2025-020', customer_id: 'c1', customer: mockCustomers[0],
    estimate_id: 'e1',
    title: 'TV Mount + Wire Concealment', service_category: 'tv_mounting',
    description: 'Mount 65" Samsung above console. Conceal HDMI + power in wall.',
    status: 'completed', scheduled_date: '2025-05-15',
    arrival_window_start: '10:00 AM', arrival_window_end: '12:00 PM',
    completed_at: '2025-05-15T12:30:00Z',
    notes: 'Studs at 16" OC. Drywall anchor needed on left side.',
    materials: [], before_photos: [], after_photos: [],
    created_at: '2025-05-10T14:00:00Z'
  },
  {
    id: 'j3', job_number: 'JOB-2025-021', customer_id: 'c2', customer: mockCustomers[1],
    estimate_id: 'e2',
    title: 'Smart Switch Upgrade (12 switches)', service_category: 'smart_switches',
    description: 'Replace 12 standard switches with Lutron Caseta throughout home.',
    status: 'approved', notes: '', materials: [],
    before_photos: [], after_photos: [], created_at: '2025-05-20T15:00:00Z'
  },
]

export const mockInvoices: Invoice[] = [
  {
    id: 'inv1', invoice_number: 'INV-2025-018', customer_id: 'c3', customer: mockCustomers[2],
    job_id: 'j1',
    line_items: [
      { id: 'li8', description: 'Ceiling Fan Installation (3 fans)', quantity: 3, unit_price: 125, type: 'labor' },
      { id: 'li9', description: 'Trip fee', quantity: 1, unit_price: 50, type: 'trip_fee' },
    ],
    subtotal: 425, tax_rate: 8.25, tax_amount: 35.06, discount: 0,
    total: 460.06, amount_paid: 0, balance_due: 460.06,
    status: 'sent', payment_method: undefined, payment_notes: '',
    due_date: '2025-05-24', notes: 'Thank you for your business!',
    terms: 'Payment due upon completion of work.',
    customer_signed: false, created_at: '2025-05-16T10:00:00Z'
  },
  {
    id: 'inv2', invoice_number: 'INV-2025-017', customer_id: 'c1', customer: mockCustomers[0],
    job_id: 'j2',
    line_items: [
      { id: 'li10', description: 'TV Mounting (65")', quantity: 1, unit_price: 150, type: 'labor' },
      { id: 'li11', description: 'In-wall wire concealment kit', quantity: 1, unit_price: 45, type: 'material' },
      { id: 'li12', description: 'Trip fee', quantity: 1, unit_price: 50, type: 'trip_fee' },
    ],
    subtotal: 245, tax_rate: 8.25, tax_amount: 20.21, discount: 0,
    total: 265.21, amount_paid: 265.21, balance_due: 0,
    status: 'paid', payment_method: 'zelle', payment_notes: 'Paid same day',
    due_date: '2025-05-15', paid_at: '2025-05-15T13:00:00Z',
    notes: '', terms: 'Payment due upon completion of work.',
    customer_signed: true, created_at: '2025-05-15T12:45:00Z'
  },
]

export const mockSettings: AppSettings = {
  company_name: 'Ventora Home Services',
  tagline: 'Modern Upgrades. Done Right.',
  secondary_phrase: 'Veteran Owned & Operated',
  phone: '(832) 555-0100',
  email: 'hello@ventorahomeservices.com',
  address: '1234 Industry Ave',
  city: 'Houston', state: 'TX', zip: '77001',
  logo_url: '',
  labor_rate: 85,
  trip_fee: 50,
  tax_rate: 8.25,
  default_terms: `• Customer-supplied fixtures: Ventora is not responsible for compatibility issues with customer-supplied fixtures.
• Ladder/Safety access: Customer must ensure safe, clear access to work areas. Job may be rescheduled if access is unsafe.
• Hidden wiring: Ventora cannot guarantee hidden wiring paths in all wall types. Additional charges may apply for drywall repair.
• Material responsibility: Customer is responsible for providing correct fixtures, bulbs, and accessories unless otherwise quoted.
• Damage limitation: Ventora's liability is limited to the cost of services performed.
• Payment: Payment is due upon completion of work. Accepted: Cash, Zelle, Venmo, Check, Card (3% fee).`,
  review_link: 'https://g.page/r/ventora-review',
  services: [
    'tv_mounting','hidden_wiring','smart_switches','dimmers',
    'ceiling_fans','pendant_lighting','chandelier','landscape_lighting','led_upgrade','honey_do'
  ]
}

export const mockDashboardStats: DashboardStats = {
  new_leads: 3,
  scheduled_jobs: 2,
  pending_estimates: 2,
  unpaid_invoices: 1,
  completed_jobs_month: 8,
  monthly_revenue: 4280,
}
