'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Badge, Modal, Input, Textarea, Select, PageHeader, EmptyState } from '@/components/ui'
import { Briefcase, Plus, Calendar, Clock, CheckSquare, Square, Camera } from 'lucide-react'
import { mockJobs } from '@/lib/mock-data'
import type { Job, JobStatus, MaterialItem } from '@/types'
import { formatDate, JOB_STATUS_COLORS, JOB_STATUS_LABELS, SERVICE_LABELS, cn, generateId } from '@/lib/utils'

const STATUS_ORDER: JobStatus[] = ['new', 'quoted', 'approved', 'scheduled', 'in_progress', 'completed', 'canceled']

function JobCard({ job, onClick }: { job: Job; onClick: () => void }) {
  return (
    <Card className="card-hover cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between mb-2">
        <div className="min-w-0">
          <div className="font-mono text-[10px] text-[#4A4A4A]">{job.job_number}</div>
          <div className="font-semibold text-sm text-white mt-0.5 truncate">{job.title}</div>
          <div className="text-xs text-[#6B6B6B]">{job.customer?.name}</div>
        </div>
        <Badge className={cn(JOB_STATUS_COLORS[job.status], 'flex-shrink-0 ml-2')}>
          {JOB_STATUS_LABELS[job.status]}
        </Badge>
      </div>
      {job.scheduled_date && (
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1.5 text-xs text-[#9A9A9A]">
            <Calendar size={10} className="text-[#4A4A4A]" />
            {formatDate(job.scheduled_date)}
          </div>
          {job.arrival_window_start && (
            <div className="flex items-center gap-1.5 text-xs text-[#9A9A9A]">
              <Clock size={10} className="text-[#4A4A4A]" />
              {job.arrival_window_start} – {job.arrival_window_end}
            </div>
          )}
        </div>
      )}
      <div className="flex items-center gap-3 mt-2">
        <span className="text-xs text-[#4A4A4A]">{SERVICE_LABELS[job.service_category]}</span>
        {job.materials.length > 0 && (
          <span className="text-[10px] text-[#4A4A4A]">
            {job.materials.filter(m => m.checked).length}/{job.materials.length} materials
          </span>
        )}
      </div>
    </Card>
  )
}

function JobDetail({ job, onClose }: { job: Job; onClose: () => void }) {
  const [materials, setMaterials] = useState<MaterialItem[]>(job.materials)
  const [status, setStatus] = useState<JobStatus>(job.status)

  const toggleMaterial = (id: string) => {
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, checked: !m.checked } : m))
  }

  return (
    <Modal open={true} onClose={onClose} title={job.job_number} size="lg">
      <div className="space-y-5">
        {/* Status stepper */}
        <div>
          <div className="text-xs text-[#6B6B6B] mb-2">Status</div>
          <div className="flex gap-1.5 flex-wrap">
            {STATUS_ORDER.slice(0, -1).map(s => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={cn(
                  'px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all',
                  status === s ? JOB_STATUS_COLORS[s] + ' ring-1 ring-current' : 'border-[#242424] text-[#6B6B6B] hover:border-[#333]'
                )}
              >
                {JOB_STATUS_LABELS[s]}
              </button>
            ))}
          </div>
        </div>

        {/* Job info */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-2">
          <div className="font-semibold text-white">{job.title}</div>
          <div className="text-sm text-[#9A9A9A]">{job.customer?.name}</div>
          {job.scheduled_date && (
            <div className="flex items-center gap-2 text-sm text-[#C4C4C4]">
              <Calendar size={13} className="text-[#F5A623]" />
              {formatDate(job.scheduled_date)}
              {job.arrival_window_start && ` · ${job.arrival_window_start} – ${job.arrival_window_end}`}
            </div>
          )}
        </div>

        {/* Description & Notes */}
        <div>
          <div className="text-xs text-[#6B6B6B] mb-1.5">Description</div>
          <div className="text-sm text-[#C4C4C4] bg-[#1A1A1A] rounded-xl p-4">{job.description}</div>
        </div>
        {job.notes && (
          <div>
            <div className="text-xs text-[#6B6B6B] mb-1.5">Notes</div>
            <div className="text-sm text-[#C4C4C4] bg-[#1A1A1A] rounded-xl p-4">{job.notes}</div>
          </div>
        )}

        {/* Materials checklist */}
        {materials.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-[#6B6B6B]">Materials</div>
              <span className="text-[10px] text-[#4A4A4A]">{materials.filter(m => m.checked).length}/{materials.length} packed</span>
            </div>
            <div className="space-y-1.5">
              {materials.map(m => (
                <button
                  key={m.id}
                  onClick={() => toggleMaterial(m.id)}
                  className="w-full flex items-center gap-2.5 p-2.5 rounded-lg bg-[#1A1A1A] hover:bg-[#242424] text-left transition-colors"
                >
                  {m.checked
                    ? <CheckSquare size={14} className="text-[#F5A623] flex-shrink-0" />
                    : <Square size={14} className="text-[#4A4A4A] flex-shrink-0" />
                  }
                  <span className={cn('text-sm', m.checked ? 'line-through text-[#4A4A4A]' : 'text-white')}>
                    {m.name}
                  </span>
                  <span className="text-xs text-[#6B6B6B] ml-auto">×{m.quantity}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Photos */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-[#6B6B6B] mb-2">Before Photos</div>
            <button className="w-full h-24 border border-dashed border-[#333] rounded-xl flex flex-col items-center justify-center gap-1 text-[#4A4A4A] hover:border-[#F5A623]/30 hover:text-[#F5A623] transition-colors">
              <Camera size={18} />
              <span className="text-xs">Add photo</span>
            </button>
          </div>
          <div>
            <div className="text-xs text-[#6B6B6B] mb-2">After Photos</div>
            <button className="w-full h-24 border border-dashed border-[#333] rounded-xl flex flex-col items-center justify-center gap-1 text-[#4A4A4A] hover:border-[#F5A623]/30 hover:text-[#F5A623] transition-colors">
              <Camera size={18} />
              <span className="text-xs">Add photo</span>
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          {status === 'completed' && !job.invoice_id && (
            <Button variant="gold" size="sm" className="flex-1">Create Invoice</Button>
          )}
          <Button variant="outline" size="sm" className="flex-1">Save Changes</Button>
        </div>
      </div>
    </Modal>
  )
}

function NewJobModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal open={true} onClose={onClose} title="New Job" size="md">
      <form className="space-y-4">
        <Select label="Customer">
          <option>Select customer...</option>
          <option>Marcus Williams</option>
          <option>Priya Nair</option>
          <option>Derek & Shannon Cole</option>
        </Select>
        <Input label="Job Title" placeholder="e.g. TV Mount + Wire Concealment" />
        <Textarea label="Description" placeholder="Describe the work to be done..." />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Scheduled Date" type="date" />
          <Select label="Service Category">
            <option value="tv_mounting">TV Mounting</option>
            <option value="smart_switches">Smart Switches</option>
            <option value="ceiling_fans">Ceiling Fans</option>
            <option value="hidden_wiring">Hidden Wiring</option>
            <option value="led_upgrade">LED Upgrade</option>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Arrival Window Start" placeholder="9:00 AM" />
          <Input label="Arrival Window End" placeholder="11:00 AM" />
        </div>
        <Textarea label="Notes" placeholder="Access codes, parking, special instructions..." />
        <div className="flex gap-2 pt-2">
          <Button type="submit" className="flex-1">Create Job</Button>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </Modal>
  )
}

export default function JobsPage() {
  const [selected, setSelected] = useState<Job | null>(null)
  const [adding, setAdding] = useState(false)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? mockJobs : mockJobs.filter(j => j.status === filter)

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <PageHeader
          title="Jobs"
          subtitle={`${mockJobs.filter(j => j.status === 'scheduled').length} scheduled`}
          action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Job</Button>}
        />

        <div className="flex gap-1.5 mb-5 bg-[#111111] border border-[#1A1A1A] rounded-xl p-1 overflow-x-auto">
          {[{ key: 'all', label: 'All' }, ...STATUS_ORDER.map(s => ({ key: s, label: JOB_STATUS_LABELS[s] }))].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all',
                filter === key ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'text-[#6B6B6B] hover:text-white'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Briefcase} title="No jobs" action={<Button onClick={() => setAdding(true)}><Plus size={14} /> New Job</Button>} />
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(j => (
              <JobCard key={j.id} job={j} onClick={() => setSelected(j)} />
            ))}
          </div>
        )}

        {selected && <JobDetail job={selected} onClose={() => setSelected(null)} />}
        {adding && <NewJobModal onClose={() => setAdding(false)} />}
      </div>
    </AppLayout>
  )
}
