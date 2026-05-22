'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, Users, FileText, Briefcase, Receipt,
  ClipboardList, Star, Settings, Zap, ChevronRight, X, Menu
} from 'lucide-react'
import { useState } from 'react'

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: ClipboardList },
  { href: '/customers', label: 'Customers', icon: Users },
  { href: '/estimates', label: 'Estimates', icon: FileText },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/invoices', label: 'Invoices', icon: Receipt },
  { href: '/reviews', label: 'Reviews', icon: Star },
  { href: '/settings', label: 'Settings', icon: Settings },
]

function NavItem({ href, label, icon: Icon, onClick }: { href: string; label: string; icon: React.ElementType; onClick?: () => void }) {
  const pathname = usePathname()
  const active = pathname.startsWith(href)
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group',
        active
          ? 'bg-[#F5A623]/10 text-[#F5A623] border-l-2 border-[#F5A623] pl-[14px]'
          : 'text-[#9A9A9A] hover:text-[#F5F5F5] hover:bg-[#1A1A1A]'
      )}
    >
      <Icon size={16} className={cn(active ? 'text-[#F5A623]' : 'text-[#6B6B6B] group-hover:text-[#9A9A9A]')} />
      {label}
      {active && <ChevronRight size={12} className="ml-auto text-[#F5A623]" />}
    </Link>
  )
}

export function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full bg-[#111111] border-r border-[#1A1A1A]">
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-[#1A1A1A]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#F5A623] rounded-md flex items-center justify-center">
            <Zap size={14} className="text-black" fill="black" />
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-tight">VENTORA</div>
            <div className="text-[9px] text-[#6B6B6B] uppercase tracking-widest -mt-0.5">Home Services</div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-[#6B6B6B] hover:text-white p-1">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <div className="text-[10px] font-semibold text-[#4A4A4A] uppercase tracking-widest px-4 mb-2">Operations</div>
        {nav.slice(0, 6).map(item => (
          <NavItem key={item.href} {...item} onClick={onClose} />
        ))}
        <div className="text-[10px] font-semibold text-[#4A4A4A] uppercase tracking-widest px-4 mt-4 mb-2">More</div>
        {nav.slice(6).map(item => (
          <NavItem key={item.href} {...item} onClick={onClose} />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[#1A1A1A]">
        <div className="text-[10px] text-[#4A4A4A] text-center">⭐ Veteran Owned & Operated</div>
      </div>
    </div>
  )
}

export function MobileHeader() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur border-b border-[#1A1A1A] flex items-center justify-between px-4 py-3 md:hidden">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#F5A623] rounded flex items-center justify-center">
            <Zap size={12} className="text-black" fill="black" />
          </div>
          <span className="text-sm font-bold text-white tracking-tight">VENTORA</span>
        </div>
        <button onClick={() => setOpen(true)} className="text-[#9A9A9A] hover:text-white p-1">
          <Menu size={20} />
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64">
            <Sidebar onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  )
}
