'use client'

import {useEnquiry} from '@/hooks/useEnquiry'

import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FileText,
  Lightbulb,
  Route,
  ScrollText,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { cn } from '@/lib/utils'

/* ------------------------------ Call types -------------------------------- */

const CALL_TYPES = [
  {
    value: 'project-discussion',
    title: 'Project Discussion',
    description: 'Discuss your idea, requirements, and approach',
    duration: '30 min',
  },
  {
    value: 'technical-consultation',
    title: 'Technical Consultation',
    description: 'Deep dive on architecture, stack, or code',
    duration: '45 min',
  },
  {
    value: 'career-mentorship',
    title: 'Career & Mentorship',
    description: 'Guidance on AI, web dev, and growth',
    duration: '30 min',
  },
]

const TIME_SLOTS = ['11:00 AM', '2:00 PM', '4:00 PM', '6:00 PM IST']

const BENEFITS = [
  {
    icon: Lightbulb,
    title: 'Get Expert Advice',
    description:
      'Straight, experience-based answers on scope, stack, and what is realistic — no fluff.',
  },
  {
    icon: Route,
    title: 'Clear Next Steps',
    description:
      'You leave the call with a concrete plan: what to build, in what order, and what it takes.',
  },
  {
    icon: CheckCircle2,
    title: 'No Obligation',
    description:
      'The call is free and pressure-free. Move forward only when it makes sense for you.',
  },
]

/* ------------------------------ Calendar bits ----------------------------- */

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

interface CalendarCell {
  date: Date
  inMonth: boolean
  disabled: boolean
}

function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const first = new Date(year, month, 1)
  const startOffset = first.getDay() // Sunday-first grid
  const cells: CalendarCell[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const startDate = new Date(year, month, 1 - startOffset)
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i)
    cells.push({
      date,
      inMonth: date.getMonth() === month,
      disabled: date < today,
    })
  }
  return cells
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  )
}

/* --------------------------------- View ----------------------------------- */

interface Booking {
  type: string
  date: Date
  time: string
  notes: string
}

export function BookConsultationView() {
  const {send,sending}=useEnquiry()
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const now = useMemo(() => new Date(), [])
  const [callType, setCallType] = useState('')
  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState('')
  const [notes, setNotes] = useState('')
  const [booking, setBooking] = useState<Booking | null>(null)

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth])
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  })

  const canShiftMonth = (delta: number): boolean => {
    const target = new Date(viewYear, viewMonth + delta, 1)
    const endOfTarget = new Date(target.getFullYear(), target.getMonth() + 1, 0)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return endOfTarget >= today
  }

  const shiftMonth = (delta: number) => {
    if (!canShiftMonth(delta)) return
    const target = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(target.getFullYear())
    setViewMonth(target.getMonth())
  }

  const ready = Boolean(callType && selectedDate && selectedTime)

  const book = async () => {
    if (!callType || !selectedDate || !selectedTime) return
    const date = [selectedDate.getFullYear(),String(selectedDate.getMonth()+1).padStart(2,'0'),String(selectedDate.getDate()).padStart(2,'0')].join('-')
    if (!await send({kind:'booking',name,email,type:callType,date,time:selectedTime,notes})) return
    setBooking({ type: callType, date: selectedDate, time: selectedTime, notes })
    toast.success('Consultation request received.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ----------------------------- Confirmation ------------------------------ */

  if (booking) {
    const typeLabel = CALL_TYPES.find((c) => c.value === booking.type)
    const dateLabel = booking.date.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    return (
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-20 left-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 md:py-28">
          <Card className="rounded-2xl border-border shadow-warm dark:shadow-dusk">
            <CardContent className="flex flex-col items-center gap-6 p-8 text-center sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary cta-glow">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Consultation requested
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Your preferred slot has been saved. I will email you to confirm availability.
                </p>
              </div>

              <dl className="w-full max-w-md rounded-xl border border-border bg-background/60 p-6 text-left">
                <div className="flex flex-col gap-1 border-b border-border/60 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <dt className="text-sm font-medium text-muted-foreground sm:w-32">Call type</dt>
                  <dd className="text-sm font-medium">
                    {typeLabel?.title} · {typeLabel?.duration}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-border/60 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <dt className="text-sm font-medium text-muted-foreground sm:w-32">Date</dt>
                  <dd className="text-sm font-medium">{dateLabel}</dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-border/60 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <dt className="text-sm font-medium text-muted-foreground sm:w-32">Time</dt>
                  <dd className="text-sm font-medium">{booking.time}</dd>
                </div>
                {booking.notes && (
                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4">
                    <dt className="text-sm font-medium text-muted-foreground sm:w-32">
                      Pre-call notes
                    </dt>
                    <dd className="text-sm leading-relaxed">{booking.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="cta-glow h-11 rounded-lg px-5 font-medium">
                  <a href="/start-project">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  className="h-11 rounded-lg px-5 text-foreground/80 hover:bg-foreground/5"
                  onClick={() => {
                    setBooking(null)
                    setCallType('')
                    setSelectedDate(null)
                    setSelectedTime('')
                    setNotes('')
                  }}
                >
                  Book Another Call
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  /* ------------------------------- Main view -------------------------------- */

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-24 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-6xl px-4 pb-8 pt-14 sm:px-6 md:pb-10 md:pt-20">
          <Reveal>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Book a Consultation —{' '}
              <span className="text-primary">
                Let&apos;s discuss your idea, goals, or challenges.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A focused call to untangle your problem and map the shortest path forward.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section aria-label="Why book a call">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <Stagger className="grid gap-4 md:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <Card className="h-full rounded-xl border-border bg-background/60">
                  <CardContent className="flex flex-col gap-3 p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <benefit.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-base font-semibold tracking-tight">
                      {benefit.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Booking form */}
      <section aria-label="Booking form" className="mt-10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          {/* Left: call type + notes */}
          <Reveal className="flex flex-col gap-6">
            <Card className="rounded-xl border-border shadow-warm dark:shadow-dusk">
              <CardContent className="p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                  <Compass className="h-5 w-5 text-primary" aria-hidden="true" />
                  Choose a Call Type
                </h2>
                <RadioGroup
                  value={callType}
                  onValueChange={setCallType}
                  className="mt-5 flex flex-col gap-3"
                  aria-label="Call type"
                >
                  {CALL_TYPES.map((option) => (
                    <Label
                      key={option.value}
                      htmlFor={`call-${option.value}`}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors',
                        callType === option.value
                          ? 'border-primary bg-primary/5 ring-1 ring-primary'
                          : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5',
                      )}
                    >
                      <RadioGroupItem
                        id={`call-${option.value}`}
                        value={option.value}
                        className="mt-1"
                      />
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="flex flex-wrap items-center gap-2 font-medium text-foreground">
                          {option.title}
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {option.duration}
                          </span>
                        </span>
                        <span className="text-sm font-normal leading-snug text-muted-foreground">
                          {option.description}
                        </span>
                      </span>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-border shadow-warm dark:shadow-dusk">
              <CardContent className="flex flex-col gap-3 p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                  <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
                  Add Pre-Call Notes
                  <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                </h2>
                <div className="flex items-baseline justify-between gap-3">
                  <Label htmlFor="precall-notes" className="sr-only">
                    Pre-call notes
                  </Label>
                  <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
                    {notes.length}/500
                  </span>
                </div>
                <Textarea
                  id="precall-notes"
                  placeholder="Context, links, or questions you want covered during the call."
                  rows={4}
                  maxLength={500}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </CardContent>
            </Card>
          </Reveal>

          {/* Right: calendar + slots */}
          <Reveal delay={0.08}>
            <Card className="h-full rounded-xl border-border shadow-warm dark:shadow-dusk">
              <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
                  <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
                  Select a Date & Time
                </h2>

                {/* Mini month calendar */}
                <div
                  className="rounded-xl border border-border p-4"
                  role="group"
                  aria-label="Month calendar"
                >
                  <div className="flex items-center justify-between">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => shiftMonth(-1)}
                      disabled={!canShiftMonth(-1)}
                      aria-label="Previous month"
                      className="h-9 w-9"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <p className="font-display text-base font-semibold" aria-live="polite">
                      {monthLabel}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => shiftMonth(1)}
                      disabled={!canShiftMonth(1)}
                      aria-label="Next month"
                      className="h-9 w-9"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>

                  <div className="mt-4 grid grid-cols-7 gap-1">
                    {WEEKDAYS.map((day) => (
                      <span
                        key={day}
                        className="flex h-8 items-center justify-center text-xs font-medium text-muted-foreground"
                      >
                        {day}
                      </span>
                    ))}
                    {cells.map((cell) => {
                      const isSelected = selectedDate ? sameDay(cell.date, selectedDate) : false
                      return (
                        <button
                          key={cell.date.toISOString()}
                          type="button"
                          disabled={cell.disabled}
                          aria-pressed={isSelected}
                          aria-label={cell.date.toLocaleDateString('en-IN', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                          onClick={() => setSelectedDate(cell.date)}
                          className={cn(
                            'flex h-9 items-center justify-center rounded-lg text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            !cell.inMonth && 'text-muted-foreground/40',
                            cell.inMonth && !isSelected && !cell.disabled &&
                              'text-foreground hover:bg-primary/10',
                            cell.disabled && 'cursor-not-allowed text-muted-foreground/30',
                            isSelected && 'bg-primary font-semibold text-primary-foreground cta-glow',
                          )}
                        >
                          {cell.date.getDate()}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Time slots */}
                <div className="flex flex-col gap-3">
                  <Label>Available slots</Label>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Time slots">
                    {TIME_SLOTS.map((slot) => {
                      const selected = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          disabled={!selectedDate}
                          onClick={() => setSelectedTime(slot)}
                          className={cn(
                            'inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
                            !selectedDate && 'cursor-not-allowed opacity-50',
                          )}
                        >
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                  {!selectedDate && (
                    <p className="text-xs text-muted-foreground">
                      Pick a date first — then choose a slot.
                    </p>
                  )}
                </div>

                {/* Summary + CTA */}
                <div className="mt-auto flex flex-col gap-3 border-t border-border/60 pt-5">
                  <p className="text-sm text-muted-foreground" aria-live="polite">
                    {callType && selectedDate && selectedTime ? (
                      <>
                        <span className="font-medium text-foreground">
                          {CALL_TYPES.find((c) => c.value === callType)?.title}
                        </span>
                        {' · '}
                        {selectedDate.toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                        {' · '}
                        {selectedTime}
                      </>
                    ) : (
                      'Select a call type, date, and time to continue.'
                    )}
                  </p>
                  <div className="my-4 grid gap-3 sm:grid-cols-2"><label>Your name<input className="block w-full rounded border p-2" autoComplete="name" maxLength={200} value={name} onChange={e=>setName(e.target.value)} required/></label><label>Reply email<input className="block w-full rounded border p-2" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label></div>
                  <Button
                    onClick={book}
                    disabled={!ready || sending || !name.trim() || !email.trim()}
                    className="cta-glow h-11 rounded-lg px-6 font-medium"
                  >
                    <ScrollText className="mr-2 h-4 w-4" aria-hidden="true" />
                    Request Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
