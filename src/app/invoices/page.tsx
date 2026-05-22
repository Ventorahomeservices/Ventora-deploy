'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Badge, Modal, PageHeader, EmptyState } from '@/components/ui'
import { Receipt, Plus, CheckCircle2, AlertCircle, Clock } from 'lucide-react'
import { mockInvoices } from '@/lib/mock-data'
import type { Invoice, InvoiceStatus } from '@/types'
import { formatCurrency, formatDate, INVOICE_STATUS_COLORS, INVOICE_STATUS_LABELS, cn } from '@/lib/utils'

function InvoiceCard({ inv, onClick }: { inv: Invoice; onClick: () => void }) {
  const statusIcon = {
    paid: <CheckCircle2 size={12} className="text-emerald-400" />,
    overdue: <AlertCircle size={12} className="text-red-400" />,
    sent: <Clock size={12} className="text-blue-400" />,
    draft: null, void: null,
  }[inv.status]

  return (
    <Card className="card-hover cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <div className="font-mono text-[10px] text-[#4A4A4A]">{inv.invoice_number}</div>
          <div className="font-semibold text-sm text-white mt-0.5">{inv.customer?.name}</div>
          <div className="text-xs text-[#6B6B6B] mt-0.5">{formatDate(inv.created_at)}</div>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <div className={cn('font-bold text-lg', inv.status === 'paid' ? 'text-emerald-400' : 'text-[#F5A623]')}>
            {formatCurrency(inv.status === 'paid' ? inv.total : inv.balance_due)}
          </div>
          <div className="flex items-center justify-end gap-1 mt-1">
            {statusIcon}
            <Badge className={INVOICE_STATUS_COLORS[inv.status]}>{INVOICE_STATUS_LABELS[inv.status]}</Badge>
          </div>
        </div>
      </div>
      {inv.status === 'paid' && inv.payment_method && (
        <div className="text-xs text-[#4A4A4A] mt-2 capitalize">Paid via {inv.payment_method}</div>
      )}
    </Card>
  )
}

function InvoiceDetail({ inv, onClose }: { inv: Invoice; onClose: () => void }) {
  const [paymentMethod, setPaymentMethod] = useState(inv.payment_method || '')
  const [markingPaid, setMarkingPaid] = useState(false)

  return (
    <Modal open={true} onClose={onClose} title={inv.invoice_number} size="lg">
      <div className="space-y-5">
        <div className="flex gap-2">
          <Badge className={INVOICE_STATUS_COLORS[inv.status]}>{INVOICE_STATUS_LABELS[inv.status]}</Badge>
          <span className="text-xs text-[#6B6B6B] self-center">Due {formatDate(inv.due_date)}</span>
        </div>

        {/* Header info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1A1A1A] rounded-xl p-4">
            <div className="text-xs text-[#6B6B6B] mb-2">Bill To</div>
            <div className="font-semibold text-white text-sm">{inv.customer?.name}</div>
            <div className="text-xs text-[#9A9A9A]">{inv.customer?.phone}</div>
            <div className="text-xs text-[#9A9A9A]">{inv.customer?.address}</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-4">
            <div className="text-xs text-[#6B6B6B] mb-2">Summary</div>
            <div className="text-2xl font-bold text-[#F5A623]">{formatCurrency(inv.balance_due)}</div>
            <div className="text-xs text-[#9A9A9A]">Balance due</div>
            {inv.status === 'paid' && (
              <div className="text-xs text-emerald-400 mt-1">Paid {inv.paid_at ? formatDate(inv.paid_at) : ''}</div>
            )}
          </div>
        </div>

        {/* Line items */}
        <div>
          <div className="text-xs text-[#6B6B6B] mb-2">Line Items</div>
          <div className="space-y-1">
            {inv.line_items.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-[#1A1A1A]">
                <div>
                  <div className="text-sm text-white">{item.description}</div>
                  <div className="text-xs text-[#6B6B6B]">Qty: {item.quantity} × {formatCurrency(item.unit_price)}</div>
                </div>
                <div className="font-medium text-sm text-white">{formatCurrency(item.quantity * item.unit_price)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Subtotal</span><span>{formatCurrency(inv.subtotal)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-[#9A9A9A]">Tax ({inv.tax_rate}%)</span><span>{formatCurrency(inv.tax_amount)}</span></div>
          <div className="flex justify-between font-bold border-t border-[#333] pt-2">
            <span className="text-white">Total</span>
            <span className="text-[#F5A623]">{formatCurrency(inv.total)}</span>
          </div>
          {inv.amount_paid > 0 && (
            <div className="flex justify-between text-sm text-emerald-400">
              <span>Amount Paid</span><span>-{formatCurrency(inv.amount_paid)}</span>
            </div>
          )}
        </div>

        {/* Terms / signature */}
        {inv.terms && (
          <div>
            <div className="text-xs text-[#6B6B6B] mb-1.5">Terms & Conditions</div>
            <div className="text-xs text-[#6B6B6B] bg-[#1A1A1A] rounded-xl p-4 whitespace-pre-line">{inv.terms}</div>
          </div>
        )}

        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <input type="checkbox" defaultChecked={inv.customer_signed} className="accent-[#F5A623]" />
            <span className="text-xs text-[#9A9A9A]">Customer acknowledged and agreed to terms</span>
          </div>
        </div>

        {/* Mark paid */}
        {inv.status !== 'paid' && (
          <div className="space-y-2">
            <select
              className="input-base"
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value)}
            >
              <option value="">Select payment method...</option>
              {['cash', 'check', 'card', 'venmo', 'zelle', 'other'].map(m => (
                <option key={m} value={m} className="capitalize">{m.charAt(0).toUpperCase() + m.slice(1)}</option>
              ))}
            </select>
            <Button variant="gold" className="w-full" disabled={!paymentMethod}>
              <CheckCircle2 size={14} /> Mark as Paid
            </Button>
          </div>
        )}

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">Print / PDF</Button>
          <Button variant="outline" size="sm" className="flex-1">Send to Customer</Button>
        </div>
      </div>
    </Modal>
  )
}

export default function InvoicesPage() {
  const [selected, setSelected] = useState<Invoice | null>(null)
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all' ? mockInvoices : mockInvoices.filter(i => i.status === filter)
  const totalUnpaid = mockInvoices.filter(i => i.status !== 'paid' && i.status !== 'void').reduce((s, i) => s + i.balance_due, 0)

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <PageHeader
          title="Invoices"
          subtitle={`${formatCurrency(totalUnpaid)} outstanding`}
          action={<Button><Plus size={14} /> New Invoice</Button>}
        />

        <div className="flex gap-1.5 mb-5 bg-[#111111] border border-[#1A1A1A] rounded-xl p-1 overflow-x-auto">
          {['all', 'draft', 'sent', 'paid', 'overdue'].map(f => (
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
          <EmptyState icon={Receipt} title="No invoices" />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(i => (
              <InvoiceCard key={i.id} inv={i} onClick={() => setSelected(i)} />
            ))}
          </div>
        )}

        {selected && <InvoiceDetail inv={selected} onClose={() => setSelected(null)} />}
      </div>
    </AppLayout>
  )
}
