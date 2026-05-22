'use client'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { useEffect } from 'react'

// ─── Button ────────────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export function Button({ variant = 'gold', size = 'md', className, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed'
  const variants = {
    gold: 'bg-[#F5A623] text-black hover:bg-[#F7C05A] active:bg-[#D4891A]',
    outline: 'border border-[#333] text-[#C4C4C4] hover:border-[#4A4A4A] hover:text-white hover:bg-[#1A1A1A]',
    ghost: 'text-[#9A9A9A] hover:text-white hover:bg-[#1A1A1A]',
    danger: 'bg-red-600/10 border border-red-600/30 text-red-400 hover:bg-red-600/20',
  }
  const sizes = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-sm px-5 py-2.5',
  }
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

// ─── Badge ─────────────────────────────────────────────────────
export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn('status-badge', className)}>
      {children}
    </span>
  )
}

// ─── Card ──────────────────────────────────────────────────────
export function Card({ className, children, onClick }: { className?: string; children: React.ReactNode; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-[#111111] border border-[#1A1A1A] rounded-xl p-4',
        onClick && 'cursor-pointer card-hover',
        className
      )}
    >
      {children}
    </div>
  )
}

// ─── Input ─────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}
export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">{label}</label>}
      <input className={cn('input-base', error && 'border-red-500', className)} {...props} />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

// ─── Select ─────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
}
export function Select({ label, error, className, children, ...props }: SelectProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">{label}</label>}
      <select
        className={cn('input-base appearance-none', error && 'border-red-500', className)}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

// ─── Textarea ──────────────────────────────────────────────────
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}
export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <div className="space-y-1">
      {label && <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">{label}</label>}
      <textarea
        className={cn('input-base resize-none', className)}
        rows={3}
        {...props}
      />
    </div>
  )
}

// ─── Modal ─────────────────────────────────────────────────────
interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
}
export function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null
  const sizeMap = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={cn(
        'relative w-full bg-[#111111] border border-[#242424] rounded-t-2xl sm:rounded-xl shadow-2xl animate-slide-up',
        'max-h-[90vh] overflow-y-auto',
        sizeMap[size]
      )}>
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#1A1A1A] sticky top-0 bg-[#111111] z-10">
            <h2 className="font-semibold text-white text-base">{title}</h2>
            <button onClick={onClose} className="text-[#6B6B6B] hover:text-white p-1">
              <X size={16} />
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

// ─── Page Header ───────────────────────────────────────────────
export function PageHeader({ title, subtitle, action }: {
  title: string; subtitle?: string; action?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-bold text-white">{title}</h1>
        {subtitle && <p className="text-sm text-[#6B6B6B] mt-0.5">{subtitle}</p>}
      </div>
      {action && <div className="ml-4 flex-shrink-0">{action}</div>}
    </div>
  )
}

// ─── Empty State ───────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description, action }: {
  icon: React.ElementType; title: string; description?: string; action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-4">
        <Icon size={20} className="text-[#4A4A4A]" />
      </div>
      <p className="text-sm font-medium text-[#6B6B6B]">{title}</p>
      {description && <p className="text-xs text-[#4A4A4A] mt-1">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

// ─── Stat Card ─────────────────────────────────────────────────
export function StatCard({ label, value, icon: Icon, color = 'gold', sub }: {
  label: string; value: string | number; icon: React.ElementType; color?: 'gold' | 'blue' | 'green' | 'red'; sub?: string
}) {
  const colors = {
    gold: 'bg-[#F5A623]/10 text-[#F5A623]',
    blue: 'bg-blue-500/10 text-blue-400',
    green: 'bg-emerald-500/10 text-emerald-400',
    red: 'bg-red-500/10 text-red-400',
  }
  return (
    <Card className="flex items-start gap-3">
      <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', colors[color])}>
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <div className="text-xl font-bold text-white">{value}</div>
        <div className="text-xs text-[#6B6B6B] mt-0.5">{label}</div>
        {sub && <div className="text-xs text-[#4A4A4A] mt-0.5">{sub}</div>}
      </div>
    </Card>
  )
}
