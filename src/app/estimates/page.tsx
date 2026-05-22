'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Badge, Modal, Input, Textarea, Select, PageHeader, EmptyState } from '@/components/ui'
import { FileText, Plus, Trash2, CheckCircle2 } from 'lucide-react'
import { mockEstimates, mockSettings } from '@/lib/mock-data'
import type { Estimate, LineItem } from '@/types'
import { formatCurrency, formatDate, ESTIMATE_STATUS_COLORS, ESTIMATE_STATUS_LABELS, cn, generateId } from '@/lib/utils'

function EstimateCard({ est, onClick }: { est: Estimate; onClick: () => void }) {
  return (
    <Card className="card-hover cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="font-mono text-xs text-[#6B6B6B]">{est.estimate_number}</div>
          <div className="font-semibold text-sm text-white mt-0.5">{est.customer?.name}</div>
        </div>
        <div className="text-right">
          <div className="font-bold text-base text-[#F5A623]">{formatCurrency(est.total)}</div>
          <Badge className={cn(ESTIMATE_STATUS_COLORS[est.status], 'mt-1')}>
            {ESTIMATE_STATUS_LABELS[est.status]}
          </Badge>
        </div>
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-[#6B6B6B]">{est.line_items.length} line item{est.line_items.length !== 1 ? 's' : ''}</span>
        <span className="text-xs text-[#4A4A4A]">Valid until {formatDate(est.valid_until)}</span>
      </div>
      {est.customer_approved && (
        <div className="flex items-center gap-1.5 mt-2 text-emerald-400 text-xs">
          <CheckCircle2 size={11} />
          <span>Customer approved {est.approved_at ? formatDate(est.approved_at) : ''}</span>
        </div>
      )}
    </Card>
  )
}

function LineItemRow({ item, onRemove, onChange }: {
  item: LineItem;
  onRemove: () => void;
  onChange: (updated: LineItem) => void
}) {
  return (
    <div className="grid grid-cols-12 gap-2 items-center">
      <div className="col-span-5">
        <input
          className="input-base text-xs"
          value={item.description}
          onChange={e => onChange({ ...item, description: e.target.value })}
          placeholder="Description"
        />
      </div>
      <div className="col-span-2">
        <select
          className="input-base text-xs"
          value={item.type}
          onChange={e => onChange({ ...item, type: e.target.value as LineItem['type'] })}
        >
          <option value="labor">Labor</option>
          <option value="material">Material</option>
          <option value="trip_fee">Trip Fee</option>
          <option value="discount">Discount</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="col-span-2">
        <input
          className="input-base text-xs"
          type="number"
          value={item.quantity}
          onChange={e => onChange({ ...item, quantity: parseFloat(e.target.value) || 0 })}
          placeholder="Qty"
        />
      </div>
      <div className="col-span-2">
        <input
          className="input-base text-xs"
          type="number"
          value={item.unit_price}
          onChange={e => onChange({ ...item, unit_price: parseFloat(e.target.value) || 0 })}
          placeholder="Price"
        />
      </div>
      <div className="col-span-1 flex justify-end">
        <button onClick={onRemove} className="text-[#4A4A4A] hover:text-red-400 p-1">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}

function EstimateDetail({ est, onClose }: { est: Estimate; onClose: () => void }) {
  return (
    <Modal open={true} onClose={onClose} title={est.estimate_number} size="lg">
      <div className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          <Badge className={ESTIMATE_STATUS_COLORS[est.status]}>{ESTIMATE_STATUS_LABELS[est.status]}</Badge>
          {est.customer_approved && <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Customer Approved</Badge>}
        </div>

        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <div className="text-xs text-[#6B6B6B] mb-3">Bill To</div>
          <div className="font-semibold text-white">{est.customer?.name}</div>
          <div className="text-sm text-[#9A9A9A]">{est.customer?.phone}</div>
          <div className="text-sm text-[#9A9A9A]">{est.customer?.address}, {est.customer?.city}</div>
        </div>

        {/* Line items */}
        <div>
          <div className="text-xs text-[#6B6B6B] mb-2">Line Items</div>
          <div className="space-y-1">
            {est.line_items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-[#1A1A1A]">
                <div>
                  <div className="text-sm text-white">{item.description}</div>
                  <div className="text-xs text-[#6B6B6B]">{item.type} · qty {item.quantity}</div>
                </div>
                <div className="font-medium text-sm text-white">{formatCurrency(item.quantity * item.unit_price)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Subtotal</span><span className="text-white">{formatCurrency(est.subtotal)}</span></div>
          {est.discount > 0 && <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Discount</span><span className="text-emerald-400">-{formatCurrency(est.discount)}</span></div>}
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Tax ({est.tax_rate}%)</span><span className="text-white">{formatCurrency(est.tax_amount)}</span></div>
          <div className="flex justify-between font-bold text-base border-t border-[#333] pt-2">
            <span className="text-white">Total</span>
            <span className="text-[#F5A623]">{formatCurrency(est.total)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {est.status === 'approved' && !est.job_id && (
            <Button variant="gold" size="sm" className="flex-1">Convert to Job</Button>
          )}
          <Button variant="outline" size="sm" className="flex-1">Send to Customer</Button>
          <Button variant="outline" size="sm">Print / PDF</Button>
        </div>
      </div>
    </Modal>
  )
}

function NewEstimateModal({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState<LineItem[]>([
    { id: generateId(), description: '', quantity: 1, unit_price: 0, type: 'labor' },
  ])
  const subtotal = items.reduce((s, i) => s + i.quantity * i.unit_price, 0)
  const tax = subtotal * (mockSettings.tax_rate / 100)
  const total = subtotal + tax

  const addItem = () => setItems(prev => [...prev, { id: generateId(), description: '', quantity: 1, unit_price: 0, type: 'labor' }])
  const removeItem = (id: string) => setItems(prev => prev.filter(i => i.id !== id))
  const updateItem = (id: string, updated: LineItem) => setItems(prev => prev.map(i => i.id === id ? updated : i))

  return (
    <Modal open={true} onClose={onClose} title="New Estimate" size="lg">
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Select label="Customer">
            <option>Marcus Williams</option>
            <option>Priya Nair</option>
            <option>Derek & Shannon Cole</option>
          </Select>
          <Input label="Valid Until" type="date" />
        </div>

        {/* Line items header */}
        <div>
          <div className="grid grid-cols-12 gap-2 mb-1">
            <div className="col-span-5 text-[10px] text-[#6B6B6B] uppercase tracking-wide">Description</div>
            <div className="col-span-2 text-[10px] text-[#6B6B6B] uppercase tracking-wide">Type</div>
            <div className="col-span-2 text-[10px] text-[#6B6B6B] uppercase tracking-wide">Qty</div>
            <div className="col-span-2 text-[10px] text-[#6B6B6B] uppercase tracking-wide">Price</div>
          </div>
          <div className="space-y-2">
            {items.map(item => (
              <LineItemRow key={item.id} item={item} onRemove={() => removeItem(item.id)} onChange={u => updateItem(item.id, u)} />
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={addItem} className="mt-2 text-[#F5A623]">
            <Plus size={13} /> Add Line Item
          </Button>
        </div>

        {/* Totals preview */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-1.5">
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Tax ({mockSettings.tax_rate}%)</span><span>{formatCurrency(tax)}</span></div>
          <div className="flex justify-between font-bold border-t border-[#333] pt-2">
            <span className="text-white">Total</span>
            <span className="text-[#F5A623]">{formatCurrency(total)}</span>
          </div>
        </div>

        <Textarea label="Notes" placeholder="Additional notes for this estimate..." />
        <Textarea label="Terms" defaultValue={mockSettings.default_terms} rows={5} />

        <div className="flex gap-2 pt-2">
          <Button type="submit" className="flex-1">Save Estimate</Button>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  )
}

export default function EstimatesPage() {
  const [selected, setSelected] = useState<Estimate | null>(null)
  const [adding, setAdding] = useState(false)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? mockEstimates : mockEstimates.filter(e => e.status === filter)

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <PageHeader
          title="Estimates"
          subtitle="Create and track customer estimates"
          action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Estimate</Button>}
        />

        <div className="flex gap-1.5 mb-5 bg-[#111111] border border-[#1A1A1A] rounded-xl p-1 overflow-x-auto">
          {['all', 'draft', 'sent', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
                filter === f ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'text-[#6B6B6B] hover:text-white'
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={FileText} title="No estimates" action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Estimate</Button>} />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(e => (
              <EstimateCard key={e.id} est={e} onClick={() => setSelected(e)} />
            ))}
          </div>
        )}

        {selected && <EstimateDetail est={selected} onClose={() => setSelected(null)} />}
        {adding && <NewEstimateModal onClose={() => setAdding(false)} />}
      </div>
    </AppLayout>
  )
}
