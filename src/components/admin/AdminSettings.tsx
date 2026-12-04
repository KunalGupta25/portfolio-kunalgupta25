'use client'

import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { adminSettingsDefaults } from '@/content/admin'

const THEME_OPTIONS = ['Light', 'Dark', 'System']
const AVAILABILITY_OPTIONS = [
  'Available for projects',
  'Limited availability',
  'Fully booked',
]

export function AdminSettings() {
  const [form, setForm] = useState({
    siteTitle: adminSettingsDefaults.siteTitle,
    tagline: adminSettingsDefaults.tagline,
    contactEmail: adminSettingsDefaults.contactEmail,
    themeDefault: adminSettingsDefaults.themeDefault,
    availability: adminSettingsDefaults.availability,
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Settings saved — changes apply to the live site on deploy (demo).')
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div className="rounded-xl border bg-card p-5 md:p-6">
        <h4 className="font-display text-xl">Site Settings</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Global settings for the portfolio site. Saved locally in this demo.
        </p>
        <form onSubmit={handleSave} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="settings-title">Site title</Label>
            <Input
              id="settings-title"
              value={form.siteTitle}
              onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="settings-tagline">Tagline</Label>
            <Textarea
              id="settings-tagline"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="settings-email">Contact email</Label>
            <Input
              id="settings-email"
              type="email"
              value={form.contactEmail}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="settings-theme">Theme default</Label>
              <Select
                value={form.themeDefault}
                onValueChange={(v) => setForm({ ...form, themeDefault: v })}
              >
                <SelectTrigger id="settings-theme">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {THEME_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="settings-availability">Availability status</Label>
              <Select
                value={form.availability}
                onValueChange={(v) => setForm({ ...form, availability: v })}
              >
                <SelectTrigger id="settings-availability">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABILITY_OPTIONS.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" className="cta-glow h-11">
            Save Settings
          </Button>
        </form>
      </div>
    </div>
  )
}
