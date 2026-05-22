'use client'
import AppLayout from '@/components/layout/AppLayout'
import { StatCard, Card, Button, Badge } from '@/components/ui'
import {
  Users, ClipboardList, FileText, Briefcase, Receipt,
  CheckCircle2, DollarSign, Plus, ArrowRight, Zap, Clock
} from 'lucide-react'
import { mockDashboardStats, mockLeads, mockJobs, mockInvoices } from '@/lib/mock-data'
import { formatCurrency, formatDate, SERVICE_LABELS, JOB_STATUS_COLORS, JOB_STATUS_LABELS, INVOICE_STATUS_COLORS, INVOICE_STATUS_LABELS } from '@/lib/utils'
import Link from 'next/link'

export default function DashboardPage() {
  const stats = mockDashboardStats
  const recentLeads = mockLeads.filter(l => l.status === 'new').slice(0, 3)
  const upcomingJobs = mockJobs.filter(j => j.status === 'scheduled' || j.status === 'approved').slice(0, 3)
  const unpaidInvoices = mockInvoices.filter(i => i.status === 'sent' || i.status === 'overdue').slice(0, 3)

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={14} className="text-[#F5A623]" />
            <span className="text-xs text-[#F5A623] font-medium uppercase tracking-widest">Dashboard</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Good morning ⚡</h1>
          <p className="text-sm text-[#6B6B6B] mt-0.5">Ventora Home Services — Admin Portal</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
          {[
            { label: 'New Lead', icon: Plus, href: '/leads/new', color: 'bg-[#F5A623]/10 border-[#F5A623]/20 text-[#F5A623]' },
            { label: 'New Estimate', icon: FileText, href: '/estimates/new', color: 'bg-blue-500/10 border-blue-500/20 text-blue-400' },
            { label: 'New Job', icon: Briefcase, href: '/jobs/new', color: 'bg-purple-500/10 border-purple-500/20 text-purple-400' },
            { label: 'New Invoice', icon: Receipt, href: '/invoices/new', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
          ].map(({ label, icon: Icon, href, color }) => (
            <Link key={label} href={href}>
              <Card className={`border text-center py-3 cursor-pointer hover:scale-[1.02] transition-transform ${color}`}>
                <Icon size={18} className="mx-auto mb-1.5" />
                <div className="text-xs font-medium">{label}</div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          <StatCard label="New Leads" value={stats.new_leads} icon={ClipboardList} color="gold" />
          <StatCard label="Scheduled Jobs" value={stats.scheduled_jobs} icon={Briefcase} color="blue" />
          <StatCard label="Pending Estimates" value={stats.pending_estimates} icon={FileText} color="blue" />
          <StatCard label="Unpaid Invoices" value={stats.unpaid_invoices} icon={Receipt} color="red" />
          <StatCard label="Completed This Month" value={stats.completed_jobs_month} icon={CheckCircle2} color="green" />
          <StatCard
            label="Monthly Revenue"
            value={formatCurrency(stats.monthly_revenue)}
            icon={DollarSign}
            color="green"
            sub="May 2025"
          />
        </div>

        {/* Three columns of recent activity */}
        <div className="grid md:grid-cols-3 gap-4">

          {/* New Leads */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#9A9A9A] uppercase tracking-widest">New Leads</span>
              <Link href="/leads" className="text-xs text-[#F5A623] hover:text-[#F7C05A] flex items-center gap-1">
                All <ArrowRight size={10} />
              </Link>
            </div>
            <div className="space-y-2">
              {recentLeads.length === 0 && (
                <Card><p className="text-xs text-[#6B6B6B] text-center py-2">No new leads</p></Card>
              )}
              {recentLeads.map(lead => (
                <Link key={lead.id} href={`/leads/${lead.id}`}>
                  <Card className="card-hover">
                    <div className="font-medium text-sm text-white">{lead.customer_name}</div>
                    <div className="text-xs text-[#6B6B6B] mt-0.5">{SERVICE_LABELS[lead.service_category]}</div>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Clock size={10} className="text-[#4A4A4A]" />
                      <span className="text-[10px] text-[#4A4A4A]">{formatDate(lead.created_at)}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Upcoming Jobs */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#9A9A9A] uppercase tracking-widest">Upcoming Jobs</span>
              <Link href="/jobs" className="text-xs text-[#F5A623] hover:text-[#F7C05A] flex items-center gap-1">
                All <ArrowRight size={10} />
              </Link>
            </div>
            <div className="space-y-2">
              {upcomingJobs.length === 0 && (
                <Card><p className="text-xs text-[#6B6B6B] text-center py-2">No upcoming jobs</p></Card>
              )}
              {upcomingJobs.map(job => (
                <Link key={job.id} href={`/jobs/${job.id}`}>
                  <Card className="card-hover">
                    <div className="font-medium text-sm text-white truncate">{job.title}</div>
                    <div className="text-xs text-[#6B6B6B] mt-0.5">{job.customer?.name}</div>
                    <div className="flex items-center justify-between mt-1.5">
                      <Badge className={JOB_STATUS_COLORS[job.status]}>{JOB_STATUS_LABELS[job.status]}</Badge>
                      {job.scheduled_date && (
                        <span className="text-[10px] text-[#4A4A4A]">{formatDate(job.scheduled_date)}</span>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Unpaid Invoices */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#9A9A9A] uppercase tracking-widest">Unpaid Invoices</span>
              <Link href="/invoices" className="text-xs text-[#F5A623] hover:text-[#F7C05A] flex items-center gap-1">
                All <ArrowRight size={10} />
              </Link>
            </div>
            <div className="space-y-2">
              {unpaidInvoices.length === 0 && (
                <Card><p className="text-xs text-[#6B6B6B] text-center py-2">All invoices paid!</p></Card>
              )}
              {unpaidInvoices.map(inv => (
                <Link key={inv.id} href={`/invoices/${inv.id}`}>
                  <Card className="card-hover">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-sm text-white">{inv.invoice_number}</div>
                        <div className="text-xs text-[#6B6B6B] mt-0.5">{inv.customer?.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-[#F5A623]">{formatCurrency(inv.balance_due)}</div>
                        <Badge className={INVOICE_STATUS_COLORS[inv.status]}>{INVOICE_STATUS_LABELS[inv.status]}</Badge>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Brand footer */}
        <div className="mt-8 text-center">
          <p className="text-[10px] text-[#333] uppercase tracking-widest">⭐ Veteran Owned & Operated · Modern Upgrades. Done Right.</p>
        </div>
      </div>
    </AppLayout>
  )
}
