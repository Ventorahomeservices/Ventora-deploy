'use client'
import { useState } from 'react'
import AppLayout from '@/components/layout/AppLayout'
import { Card, Button, Input, Textarea, PageHeader } from '@/components/ui'
import { Settings, Upload, Save, Zap, DollarSign, FileText, Star } from 'lucide-react'
import { mockSettings } from '@/lib/mock-data'
import type { AppSettings } from '@/types'

function SectionHeader({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description?: string }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className="w-8 h-8 rounded-lg bg-[#F5A623]/10 flex items-center justify-center flex-shrink-0">
        <Icon size={14} className="text-[#F5A623]" />
      </div>
      <div>
        <div className="font-semibold text-white text-sm">{title}</div>
        {description && <div className="text-xs text-[#6B6B6B] mt-0.5">{description}</div>}
      </div>
    </div>
  )
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>(mockSettings)
  const [saved, setSaved] = useState(false)

  const update = (key: keyof AppSettings, value: string | number) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-6 max-w-2xl mx-auto">
        <PageHeader title="Settings" subtitle="Company info, rates, and defaults" />

        <div className="space-y-4">

          {/* Company Info */}
          <Card>
            <SectionHeader icon={Zap} title="Company Information" />
            <div className="space-y-4">
              {/* Logo upload */}
              <div>
                <div className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide mb-2">Logo</div>
                <div className="border-2 border-dashed border-[#333] rounded-xl p-6 text-center hover:border-[#F5A623]/30 transition-colors cursor-pointer">
                  <Upload size={20} className="text-[#4A4A4A] mx-auto mb-2" />
                  <p className="text-xs text-[#6B6B6B]">Click to upload logo</p>
                  <p className="text-[10px] text-[#4A4A4A] mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>
              <Input label="Company Name" value={settings.company_name} onChange={e => update('company_name', e.target.value)} />
              <Input label="Tagline" value={settings.tagline} onChange={e => update('tagline', e.target.value)} />
              <Input label="Secondary Phrase" value={settings.secondary_phrase} onChange={e => update('secondary_phrase', e.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Phone" value={settings.phone} onChange={e => update('phone', e.target.value)} />
                <Input label="Email" value={settings.email} onChange={e => update('email', e.target.value)} />
              </div>
              <Input label="Address" value={settings.address} onChange={e => update('address', e.target.value)} />
              <div className="grid grid-cols-3 gap-3">
                <Input label="City" value={settings.city} onChange={e => update('city', e.target.value)} />
                <Input label="State" value={settings.state} onChange={e => update('state', e.target.value)} />
                <Input label="ZIP" value={settings.zip} onChange={e => update('zip', e.target.value)} />
              </div>
            </div>
          </Card>

          {/* Rates */}
          <Card>
            <SectionHeader icon={DollarSign} title="Pricing & Rates" description="Default values used in new estimates and invoices" />
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">Labor Rate / hr</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] text-sm">$</span>
                  <input
                    type="number"
                    className="input-base pl-6"
                    value={settings.labor_rate}
                    onChange={e => update('labor_rate', parseFloat(e.target.value))}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">Trip Fee</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] text-sm">$</span>
                  <input
                    type="number"
                    className="input-base pl-6"
                    value={settings.trip_fee}
                    onChange={e => update('trip_fee', parseFloat(e.target.value))}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#9A9A9A] uppercase tracking-wide">Tax Rate</label>
                <div className="relative">
                  <input
                    type="number"
                    className="input-base pr-6"
                    value={settings.tax_rate}
                    onChange={e => update('tax_rate', parseFloat(e.target.value))}
                    step={0.01}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6B6B] text-sm">%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Default Terms */}
          <Card>
            <SectionHeader icon={FileText} title="Default Terms & Conditions" description="Pre-filled on all estimates and invoices" />
            <Textarea
              value={settings.default_terms}
              onChange={e => update('default_terms', e.target.value)}
              rows={10}
            />
          </Card>

          {/* Review Link */}
          <Card>
            <SectionHeader icon={Star} title="Review Request" description="Google or Yelp review link sent after completed jobs" />
            <Input
              label="Review Link URL"
              value={settings.review_link}
              onChange={e => update('review_link', e.target.value)}
              placeholder="https://g.page/r/your-review-link"
            />
          </Card>

          {/* Save */}
          <Button onClick={handleSave} className="w-full">
            {saved ? '✓ Saved!' : <><Save size={14} /> Save Settings</>}
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
