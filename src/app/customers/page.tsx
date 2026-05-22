'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Badge, Modal, Input, Textarea, Select, PageHeader, EmptyState } from '@/components/ui'
import { Users, Plus, Phone, Mail, MapPin, Search, Tag, X } from 'lucide-react'
import { mockCustomers } from '@/lib/mock-data'
import type { Customer, CustomerTag } from '@/types'
import { cn } from '@/lib/utils'

const TAG_LABELS: Record<CustomerTag, string> = {
  repeat_customer: 'Repeat Customer',
  needs_follow_up: 'Follow-Up',
  vip: 'VIP',
  new: 'New',
  inactive: 'Inactive',
}

const TAG_COLORS: Record<CustomerTag, string> = {
  repeat_customer: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  needs_follow_up: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  vip: 'bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/20',
  new: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  inactive: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
}

function CustomerCard({ customer, onClick }: { customer: Customer; onClick: () => void }) {
  return (
    <Card className="card-hover cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#F5A623]/10 flex items-center justify-center text-[#F5A623] font-semibold text-xs flex-shrink-0">
              {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-sm text-white truncate">{customer.name}</div>
              <div className="text-xs text-[#6B6B6B] truncate">{customer.city}, {customer.state}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {customer.tags.map(tag => (
              <Badge key={tag} className={TAG_COLORS[tag]}>{TAG_LABELS[tag]}</Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex items-center gap-2 text-xs text-[#9A9A9A]">
          <Phone size={10} className="text-[#4A4A4A]" />
          {customer.phone}
        </div>
        <div className="flex items-center gap-2 text-xs text-[#9A9A9A]">
          <Mail size={10} className="text-[#4A4A4A]" />
          <span className="truncate">{customer.email}</span>
        </div>
      </div>
    </Card>
  )
}

function CustomerDetail({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  return (
    <Modal open={true} onClose={onClose} title={customer.name} size="lg">
      <div className="space-y-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {customer.tags.map(tag => (
            <Badge key={tag} className={TAG_COLORS[tag]}>{TAG_LABELS[tag]}</Badge>
          ))}
        </div>

        {/* Contact info */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Phone size={14} className="text-[#F5A623]" />
            <span className="text-sm text-white">{customer.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={14} className="text-[#F5A623]" />
            <span className="text-sm text-white">{customer.email}</span>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={14} className="text-[#F5A623] mt-0.5" />
            <span className="text-sm text-white">{customer.address}, {customer.city}, {customer.state} {customer.zip}</span>
          </div>
        </div>

        {/* Notes */}
        {customer.notes && (
          <div>
            <div className="text-xs font-semibold text-[#6B6B6B] uppercase tracking-wide mb-2">Notes</div>
            <div className="text-sm text-[#C4C4C4] bg-[#1A1A1A] rounded-xl p-4">{customer.notes}</div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="gold" size="sm" className="flex-1">Create Estimate</Button>
          <Button variant="outline" size="sm" className="flex-1">Create Job</Button>
          <Button variant="outline" size="sm">Edit</Button>
        </div>
      </div>
    </Modal>
  )
}

function AddCustomerModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal open={true} onClose={onClose} title="Add Customer" size="md">
      <form className="space-y-4">
        <Input label="Full Name" placeholder="Marcus Williams" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Phone" placeholder="(713) 555-0100" />
          <Input label="Email" placeholder="email@example.com" type="email" />
        </div>
        <Input label="Address" placeholder="1234 Main St" />
        <div className="grid grid-cols-3 gap-3">
          <Input label="City" placeholder="Houston" />
          <Input label="State" placeholder="TX" />
          <Input label="ZIP" placeholder="77001" />
        </div>
        <Textarea label="Notes" placeholder="Preferred times, access codes, special instructions..." />
        <div className="space-y-1">
          <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">Tags</label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(TAG_LABELS) as CustomerTag[]).map(tag => (
              <label key={tag} className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="accent-[#F5A623]" />
                <span className="text-xs text-[#9A9A9A]">{TAG_LABELS[tag]}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button type="submit" className="flex-1">Save Customer</Button>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  )
}

export default function CustomersPage() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Customer | null>(null)
  const [adding, setAdding] = useState(false)

  const filtered = mockCustomers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <PageHeader
          title="Customers"
          subtitle={`${mockCustomers.length} customers`}
          action={<Button onClick={() => setAdding(true)}><Plus size={14} /> Add Customer</Button>}
        />

        {/* Search */}
        <div className="relative mb-5">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A4A4A]" />
          <input
            className="input-base pl-9"
            placeholder="Search by name, phone, or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <EmptyState icon={Users} title="No customers found" action={<Button onClick={() => setAdding(true)}><Plus size={14} /> Add Customer</Button>} />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(c => (
              <CustomerCard key={c.id} customer={c} onClick={() => setSelected(c)} />
            ))}
          </div>
        )}

        {selected && <CustomerDetail customer={selected} onClose={() => setSelected(null)} />}
        {adding && <AddCustomerModal onClose={() => setAdding(false)} />}
      </div>
    </AppLayout>
  )
}
