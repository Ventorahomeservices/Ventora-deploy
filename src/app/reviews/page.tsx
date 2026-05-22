'use client'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, PageHeader } from '@/components/ui'
import { Star, Send, ExternalLink, Copy, CheckCircle2 } from 'lucide-react'
import { mockJobs, mockSettings } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'
import { useState } from 'react'

const completedJobs = mockJobs.filter(j => j.status === 'completed')

export default function ReviewsPage() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState<string[]>([])

  const handleCopy = () => {
    navigator.clipboard.writeText(mockSettings.review_link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSendReview = (jobId: string) => {
    setSent(prev => [...prev, jobId])
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-2xl mx-auto">
        <PageHeader title="Reviews" subtitle="Follow up with completed jobs" />

        {/* Review link card */}
        <Card className="mb-6 border-[#F5A623]/20">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
              <Star size={16} className="text-[#F5A623]" fill="#F5A623" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">Your Google Review Link</div>
              <div className="text-xs text-[#6B6B6B] mt-0.5">Share this link with customers after every completed job</div>
            </div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between gap-3 mb-3">
            <span className="text-xs text-[#9A9A9A] truncate font-mono">{mockSettings.review_link}</span>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={handleCopy} className="text-xs text-[#F5A623] flex items-center gap-1 hover:text-[#F7C05A]">
                {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <a href={mockSettings.review_link} target="_blank" rel="noopener noreferrer" className="text-xs text-[#6B6B6B] flex items-center gap-1 hover:text-white">
                <ExternalLink size={12} />
                Open
              </a>
            </div>
          </div>
          <p className="text-xs text-[#4A4A4A]">
            Tip: Send the review link via text within 24 hours of job completion for the highest response rate.
          </p>
        </Card>

        {/* Completed jobs */}
        <div className="text-xs font-semibold text-[#9A9A9A] uppercase tracking-widest mb-3">
          Completed Jobs — Ready for Review Request
        </div>

        {completedJobs.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <Star size={24} className="text-[#333] mx-auto mb-2" />
              <p className="text-sm text-[#6B6B6B]">No completed jobs yet</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {completedJobs.map(job => {
              const wasSent = sent.includes(job.id)
              return (
                <Card key={job.id}>
                  <div className="flex items-center justify-between">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-white">{job.customer?.name}</div>
                      <div className="text-xs text-[#6B6B6B] mt-0.5 truncate">{job.title}</div>
                      <div className="text-xs text-[#4A4A4A] mt-0.5">
                        Completed {job.completed_at ? formatDate(job.completed_at) : '—'}
                      </div>
                    </div>
                    <div className="ml-3 flex-shrink-0">
                      {wasSent ? (
                        <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
                          <CheckCircle2 size={13} />
                          <span>Sent</span>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => handleSendReview(job.id)}
                        >
                          <Send size={12} />
                          Send Review Link
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {/* Tips */}
        <div className="mt-8">
          <div className="text-xs font-semibold text-[#9A9A9A] uppercase tracking-widest mb-3">Review Tips</div>
          <Card>
            <ul className="space-y-3">
              {[
                { tip: 'Send review requests within 24 hours of job completion', star: true },
                { tip: 'Personalize the text — use the customer\'s first name', star: true },
                { tip: 'Follow up once after 3 days if no review received', star: false },
                { tip: 'Never incentivize reviews — it violates Google\'s policy', star: false },
              ].map(({ tip, star }) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-[#9A9A9A]">
                  <Star size={12} className={star ? 'text-[#F5A623] mt-0.5 flex-shrink-0' : 'text-[#333] mt-0.5 flex-shrink-0'} fill={star ? '#F5A623' : 'none'} />
                  {tip}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AppLayout>
  )
}
