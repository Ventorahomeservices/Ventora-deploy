'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Badge, Modal, Input, Textarea, Select, PageHeader, EmptyState } from '@/components/ui'
import { ClipboardList, Plus, Phone, Clock, AlertCircle, CheckCircle2 } from 'lucide-react'
import { mockLeads } from '@/lib/mock-data'
import type { Lead, UrgencyLevel, ServiceCategory } from '@/types'
import { SERVICE_LABELS, URGENCY_LABELS, formatDate, cn } from '@/lib/utils'

const URGENCY_COLORS: Record<UrgencyLevel, string> = {
  flexible: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  within_week: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  within_48h: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  emergency: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const LEAD_STATUS_COLORS = {
  new: 'bg-[#F5A623]/10 text-[#F5A623] border-[#F5A623]/20',
  contacted: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  converted: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  lost: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
}

const ALL_SERVICES = Object.keys(SERVICE_LABELS) as ServiceCategory[]

function LeadCard({ lead, onClick }: { lead: Lead; onClick: () => void }) {
  return (
    <Card className="card-hover cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="font-semibold text-sm text-white">{lead.customer_name}</div>
          <div className="text-xs text-[#6B6B6B] mt-0.5">{SERVICE_LABELS[lead.service_category]}</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <Badge className={LEAD_STATUS_COLORS[lead.status]}>{lead.status}</Badge>
          <Badge className={URGENCY_COLORS[lead.urgency]}>{URGENCY_LABELS[lead.urgency]}</Badge>
        </div>
      </div>
      <p className="text-xs text-[#9A9A9A] line-clamp-2 mb-2">{lead.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-[#6B6B6B]">
          <Phone size={10} className="text-[#4A4A4A]" />
          {lead.phone}
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#4A4A4A]">
          <Clock size={9} />
          {formatDate(lead.created_at)}
        </div>
      </div>
    </Card>
  )
}

function LeadDetail({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  return (
    <Modal open={true} onClose={onClose} title={`Lead — ${lead.customer_name}`} size="lg">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Badge className={LEAD_STATUS_COLORS[lead.status]}>{lead.status}</Badge>
          <Badge className={URGENCY_COLORS[lead.urgency]}>{URGENCY_LABELS[lead.urgency]}</Badge>
        </div>
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-2">
          {[
            ['Phone', lead.phone],
            ['Email', lead.email],
            ['Address', lead.address],
            ['Service', SERVICE_LABELS[lead.service_category]],
            ['Preferred Dates', lead.preferred_dates],
            ['Budget', lead.budget_range],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start gap-3">
              <span className="text-xs text-[#6B6B6B] w-24 flex-shrink-0">{k}</span>
              <span className="text-sm text-white">{v}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="text-xs text-[#6B6B6B] mb-1.5">Description</div>
          <div className="text-sm text-[#C4C4C4] bg-[#1A1A1A] rounded-xl p-4">{lead.description}</div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="gold" size="sm" className="flex-1">Convert to Customer</Button>
          <Button variant="outline" size="sm" className="flex-1">Create Estimate</Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">Mark Contacted</Button>
          <Button variant="danger" size="sm">Mark Lost</Button>
        </div>
      </div>
    </Modal>
  )
}

function NewLeadModal({ onClose }: { onClose: () => void }) {
  const [consent, setConsent] = useState(false)
  return (
    <Modal open={true} onClose={onClose} title="New Lead Intake" size="lg">
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input label="Customer Name" placeholder="Full name" />
          <Input label="Phone" placeholder="(713) 555-0100" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Email" placeholder="email@example.com" type="email" />
          <Select label="Urgency">
            {Object.entries(URGENCY_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
        </div>
        <Input label="Service Address" placeholder="1234 Main St, Houston TX 77001" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Service Category">
            {ALL_SERVICES.map(s => (
              <option key={s} value={s}>{SERVICE_LABELS[s]}</option>
            ))}
          </Select>
          <Input label="Budget Range" placeholder="e.g. $200–$400" />
        </div>
        <Textarea label="Description" placeholder="Describe the work needed..." rows={4} />
        <Input label="Preferred Date(s)" placeholder="e.g. Weekends, May 28–30" />

        {/* Consent */}
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={e => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#F5A623]"
            />
            <span className="text-xs text-[#9A9A9A]">
              I consent to being contacted by Ventora Home Services regarding my inquiry. I understand that submitting this form does not guarantee scheduling.
            </span>
          </label>
        </div>

        <div className="flex gap-2 pt-2">
          <Button type="submit" className="flex-1" disabled={!consent}>Submit Lead</Button>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  )
}

export default function LeadsPage() {
  const [selected, setSelected] = useState<Lead | null>(null)
  const [adding, setAdding] = useState(false)
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all' ? mockLeads : mockLeads.filter(l => l.status === filter)

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <PageHeader
          title="Leads"
          subtitle={`${mockLeads.filter(l => l.status === 'new').length} new leads`}
          action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Lead</Button>}
        />

        {/* Filter tabs */}
        <div className="flex gap-1.5 mb-5 bg-[#111111] border border-[#1A1A1A] rounded-xl p-1 overflow-x-auto">
          {['all', 'new', 'contacted', 'converted', 'lost'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
                filter === f ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'text-[#6B6B6B] hover:text-white'
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="ml-1.5 text-[10px] text-[#4A4A4A]">
                {f === 'all' ? mockLeads.length : mockLeads.filter(l => l.status === f).length}
              </span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={ClipboardList} title="No leads in this category" action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Lead</Button>} />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(l => (
              <LeadCard key={l.id} lead={l} onClick={() => setSelected(l)} />
            ))}
          </div>
        )}

        {selected && <LeadDetail lead={selected} onClose={() => setSelected(null)} />}
        {adding && <NewLeadModal onClose={() => setAdding(false)} />}
      </div>
    </AppLayout>
  )
}
