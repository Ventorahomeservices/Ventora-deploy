import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { JobStatus, EstimateStatus, InvoiceStatus, UrgencyLevel, ServiceCategory } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatPhone(phone: string): string {
  return phone.replace(/[^0-9]/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
}

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  new: 'New', quoted: 'Quoted', approved: 'Approved',
  scheduled: 'Scheduled', in_progress: 'In Progress',
  completed: 'Completed', canceled: 'Canceled',
}

export const JOB_STATUS_COLORS: Record<JobStatus, string> = {
  new: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  quoted: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  scheduled: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  in_progress: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  completed: 'bg-green-500/10 text-green-400 border-green-500/20',
  canceled: 'bg-red-500/10 text-red-400 border-red-500/20',
}

export const ESTIMATE_STATUS_LABELS: Record<EstimateStatus, string> = {
  draft: 'Draft', sent: 'Sent', approved: 'Approved', rejected: 'Rejected', expired: 'Expired',
}

export const ESTIMATE_STATUS_COLORS: Record<EstimateStatus, string> = {
  draft: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  sent: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
  expired: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
}

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  draft: 'Draft', sent: 'Sent', paid: 'Paid', overdue: 'Overdue', void: 'Void',
}

export const INVOICE_STATUS_COLORS: Record<InvoiceStatus, string> = {
  draft: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  sent: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  paid: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  overdue: 'bg-red-500/10 text-red-400 border-red-500/20',
  void: 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20',
}

export const URGENCY_LABELS: Record<UrgencyLevel, string> = {
  flexible: 'Flexible', within_week: 'Within a week',
  within_48h: 'Within 48 hrs', emergency: 'Emergency',
}

export const SERVICE_LABELS: Record<ServiceCategory, string> = {
  tv_mounting: 'TV Mounting', hidden_wiring: 'Hidden Wiring',
  smart_switches: 'Smart Switches', dimmers: 'Dimmers',
  ceiling_fans: 'Ceiling Fans', pendant_lighting: 'Pendant Lighting',
  chandelier: 'Chandelier', landscape_lighting: 'Landscape Lighting',
  led_upgrade: 'LED Upgrade', honey_do: 'Honey-Do List', other: 'Other',
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase()
}

export function calcLineItemsTotal(items: { quantity: number; unit_price: number }[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0)
}
