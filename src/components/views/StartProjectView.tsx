'use client'

import {useEnquiry} from '@/hooks/useEnquiry'

import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  Globe,
  ListChecks,
  MessageCircle,
  Save,
  Send,
  Target,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Reveal } from '@/components/site/Reveal'
import { cn } from '@/lib/utils'

/* -------------------------------- Constants ------------------------------- */

const STORAGE_KEY = 'kunal-project-brief'
const IDEA_MAX = 1200
const FEATURES_MAX = 800

interface BriefData {
  projectType: string
  title: string
  idea: string
  goal: string
  audience: string
  features: string
  scopeNotes: string
  budgetRange: string
  techPrefs: string
  assets: string
  startDate: string
  deadline: string
  budgetBand: string
  notes: string
  step: number
}

const DEFAULT_BRIEF: BriefData = {
  projectType: '',
  title: '',
  idea: '',
  goal: '',
  audience: '',
  features: '',
  scopeNotes: '',
  budgetRange: '',
  techPrefs: '',
  assets: '',
  startDate: '',
  deadline: '',
  budgetBand: '',
  notes: '',
  step: 0,
}

const STEPS = [
  { id: 'basics', label: 'Project Basics' },
  { id: 'goals', label: 'Goals & Scope' },
  { id: 'requirements', label: 'Requirements' },
  { id: 'timeline', label: 'Timeline & Budget' },
  { id: 'review', label: 'Review & Submit' },
] as const

const PROJECT_TYPES: { value: string; title: string; description: string; icon: LucideIcon }[] = [
  {
    value: 'website',
    title: 'Website',
    description: 'Business portfolio landing page',
    icon: Globe,
  },
  {
    value: 'web-app',
    title: 'Web Application',
    description: 'Web platform, SaaS web app',
    icon: AppWindow,
  },
  {
    value: 'ai-solution',
    title: 'AI Solution',
    description: 'Automation, agents, or AI integrations',
    icon: Bot,
  },
  {
    value: 'other',
    title: 'Other',
    description: "Let's talk first",
    icon: MessageCircle,
  },
]

const GOALS = [
  'Generate leads or sales',
  'Build brand and online presence',
  'Automate a manual workflow',
  'Improve team productivity',
  'Launch a new product or service',
  'Something else',
]

const BUDGET_RANGES = [
  'Not sure yet',
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹2,50,000',
  '₹2,50,000+',
]

const BUDGET_BANDS = ['Under ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹2,50,000', '₹2,50,000+']

const PROJECT_TYPE_LABELS: Record<string, string> = {
  website: 'Website',
  'web-app': 'Web Application',
  'ai-solution': 'AI Solution',
  other: 'Other',
}

/* ------------------------------- Helpers ---------------------------------- */

function formatDate(iso: string): string {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

function CharCounter({ value, max }: { value: string; max: number }) {
  return (
    <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
      {value.length}/{max}
    </span>
  )
}

function StepError({ show, message }: { show: boolean; message: string }) {
  if (!show) return null
  return (
    <p role="alert" className="text-xs font-medium text-destructive">
      {message}
    </p>
  )
}

function AnswerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border/60 py-2.5 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="shrink-0 text-sm font-medium text-muted-foreground sm:w-44">{label}</dt>
      <dd className="text-sm leading-relaxed">
        {value ? value : <span className="italic text-muted-foreground/70">Not provided</span>}
      </dd>
    </div>
  )
}

/* ------------------------------- Wizard view ------------------------------ */

export function StartProjectView() {
  const {send,sending}=useEnquiry()
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [brief, setBrief] = useState<BriefData>(DEFAULT_BRIEF)
  const [step, setStep] = useState(0)
  const [attempted, setAttempted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const hydrated = useRef(false)

  /* Load saved draft (deferred past first paint so SSR/hydration match). */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (raw) {
          const saved = JSON.parse(raw) as Partial<BriefData>
          setBrief({ ...DEFAULT_BRIEF, ...saved })
          if (typeof saved.step === 'number' && saved.step >= 0 && saved.step < STEPS.length) {
            setStep(saved.step)
          }
        }
      } catch {
        /* Corrupt draft — start fresh. */
      }
      hydrated.current = true
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  /* Persist the draft on every change. */
  useEffect(() => {
    if (!hydrated.current) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(brief))
    } catch {
      /* Storage unavailable — continue in memory. */
    }
  }, [brief])

  const update = (patch: Partial<BriefData>) => setBrief((prev) => ({ ...prev, ...patch }))

  const saveDraft = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...brief, step }))
      toast.success('Draft saved — come back anytime and pick up where you left off.')
    } catch {
      toast.error('Could not save the draft in this browser.')
    }
  }

  const stepValid = (index: number): boolean => {
    switch (index) {
      case 0:
        return brief.projectType !== ''
      case 1:
        return brief.goal !== ''
      case 2:
        return brief.budgetRange !== ''
      case 3:
        return brief.budgetBand !== ''
      default:
        return true
    }
  }

  const goTo = (index: number) => {
    setAttempted(false)
    setStep(index)
    update({ step: index })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNext = () => {
    if (!stepValid(step)) {
      setAttempted(true)
      return
    }
    if (step < STEPS.length - 1) goTo(step + 1)
  }

  const handleSubmitBrief = async () => {
    if (!await send({kind:'brief',name,email,brief})) return
    setSubmitted(true)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
    toast.success('Project brief submitted — I will get back within 24 hours.')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ------------------------------ Success state ----------------------------- */

  if (submitted) {
    return (
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-20 left-1/3 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 md:py-28">
          <Card className="rounded-2xl border-border shadow-warm dark:shadow-dusk">
            <CardContent className="flex flex-col items-center gap-5 p-8 text-center sm:p-12">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary cta-glow">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Brief received — I&apos;ll get back within 24 hours
              </h1>
              <p className="max-w-lg text-muted-foreground">
                Thanks for the detailed brief{brief.title ? ` for "${brief.title}"` : ''}. I will
                review it, sketch an approach, and reply with clear next steps and a ballpark
                estimate.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="cta-glow h-11 rounded-lg px-5 font-medium">
                  <a href="/book-consultation">
                    Book a Consultation
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  className="h-11 rounded-lg px-5 text-foreground/80 hover:bg-foreground/5"
                  onClick={() => {
                    setSubmitted(false)
                    setBrief(DEFAULT_BRIEF)
                    setStep(0)
                    hydrated.current = true
                  }}
                >
                  Start Another Brief
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  /* -------------------------------- Stepper --------------------------------- */

  const stepPercent = Math.round(((step + 1) / STEPS.length) * 100)

  const stepper = (
    <nav aria-label="Wizard progress" className="flex flex-col gap-4">
      {/* Desktop stepper */}
      <ol className="hidden items-start md:flex">
        {STEPS.map((s, index) => {
          const isDone = index < step
          const isCurrent = index === step
          return (
            <li key={s.id} className="flex flex-1 items-start last:flex-none">
              <button
                type="button"
                onClick={() => index < step && goTo(index)}
                disabled={index > step}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'group flex flex-col items-center gap-2 rounded-lg px-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  index < step && 'cursor-pointer',
                )}
              >
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors',
                    isCurrent && 'border-primary bg-primary text-primary-foreground cta-glow',
                    isDone && 'border-primary/40 bg-primary/10 text-primary',
                    !isCurrent && !isDone && 'border-border bg-card text-muted-foreground',
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-center text-xs font-medium leading-tight',
                    isCurrent ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {s.label}
                </span>
              </button>
              {index < STEPS.length - 1 && (
                <span
                  className={cn(
                    'mt-[18px] h-px flex-1',
                    index < step ? 'bg-primary/50' : 'bg-border',
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
      {/* Mobile progress */}
      <div className="flex flex-col gap-2 md:hidden">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium">
            Step {step + 1} of {STEPS.length}: {STEPS[step].label}
          </p>
          <span className="text-xs tabular-nums text-muted-foreground">{stepPercent}%</span>
        </div>
        <Progress value={stepPercent} aria-label={`Wizard progress ${stepPercent}%`} />
      </div>
    </nav>
  )

  /* ------------------------------ Step content ------------------------------ */

  const stepOne = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          What are you looking to build?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PROJECT_TYPES.map((option) => {
            const selected = brief.projectType === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => update({ projectType: option.value })}
                className={cn(
                  'flex items-start gap-3 rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected
                    ? 'border-primary bg-primary/5 ring-1 ring-primary'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5',
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                    selected ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary',
                  )}
                >
                  <option.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium">{option.title}</span>
                  <span className="text-sm leading-snug text-muted-foreground">
                    {option.description}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
        <StepError show={attempted && !brief.projectType} message="Please choose a project type to continue." />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-title">Project title</Label>
        <Input
          id="brief-title"
          placeholder="e.g. Company website for my business"
          value={brief.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor="brief-idea">Tell me about your idea</Label>
          <CharCounter value={brief.idea} max={IDEA_MAX} />
        </div>
        <Textarea
          id="brief-idea"
          placeholder="What problem does it solve? Who is it for? Anything you already have in mind."
          rows={6}
          maxLength={IDEA_MAX}
          value={brief.idea}
          onChange={(e) => update({ idea: e.target.value })}
        />
      </div>
    </div>
  )

  const stepTwo = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-goal">Primary goal</Label>
        <Select value={brief.goal} onValueChange={(v) => update({ goal: v })}>
          <SelectTrigger id="brief-goal" className="w-full" aria-invalid={attempted && !brief.goal}>
            <SelectValue placeholder="Select your primary goal" />
          </SelectTrigger>
          <SelectContent>
            {GOALS.map((goal) => (
              <SelectItem key={goal} value={goal}>
                {goal}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <StepError show={attempted && !brief.goal} message="Please pick a primary goal to continue." />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-audience">Target audience</Label>
        <Input
          id="brief-audience"
          placeholder="e.g. Small business owners, students, internal team"
          value={brief.audience}
          onChange={(e) => update({ audience: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor="brief-features">Key features</Label>
          <CharCounter value={brief.features} max={FEATURES_MAX} />
        </div>
        <Textarea
          id="brief-features"
          placeholder="List the features you know you need — pages, dashboards, integrations, admin panels."
          rows={5}
          maxLength={FEATURES_MAX}
          value={brief.features}
          onChange={(e) => update({ features: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-scope">Must-have vs nice-to-have notes</Label>
        <Textarea
          id="brief-scope"
          placeholder="Which parts are critical for launch, and which can come later?"
          rows={4}
          value={brief.scopeNotes}
          onChange={(e) => update({ scopeNotes: e.target.value })}
        />
      </div>
    </div>
  )

  const stepThree = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-budget">Budget range</Label>
        <Select value={brief.budgetRange} onValueChange={(v) => update({ budgetRange: v })}>
          <SelectTrigger
            id="brief-budget"
            className="w-full"
            aria-invalid={attempted && !brief.budgetRange}
          >
            <SelectValue placeholder="Select a rough budget range" />
          </SelectTrigger>
          <SelectContent>
            {BUDGET_RANGES.map((range) => (
              <SelectItem key={range} value={range}>
                {range}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <StepError
          show={attempted && !brief.budgetRange}
          message="Please pick a rough budget range to continue."
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-tech">Tech preferences</Label>
        <Input
          id="brief-tech"
          placeholder="e.g. Next.js, PostgreSQL, or no preference"
          value={brief.techPrefs}
          onChange={(e) => update({ techPrefs: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          No preference is fine — I will recommend what fits the project best.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-assets">Existing assets</Label>
        <Textarea
          id="brief-assets"
          placeholder="Branding, copy, designs, domain, hosting, APIs, or data you already have."
          rows={4}
          value={brief.assets}
          onChange={(e) => update({ assets: e.target.value })}
        />
      </div>
    </div>
  )

  const stepFour = (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="brief-start">Desired start date</Label>
          <Input
            id="brief-start"
            type="date"
            className="dark:[color-scheme:dark]"
            value={brief.startDate}
            onChange={(e) => update({ startDate: e.target.value })}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="brief-deadline">Target deadline</Label>
          <Input
            id="brief-deadline"
            type="date"
            className="dark:[color-scheme:dark]"
            value={brief.deadline}
            onChange={(e) => update({ deadline: e.target.value })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Label>Budget band</Label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Budget band">
          {BUDGET_BANDS.map((band) => {
            const selected = brief.budgetBand === band
            return (
              <button
                key={band}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => update({ budgetBand: selected ? '' : band })}
                className={cn(
                  'min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground',
                )}
              >
                {band}
              </button>
            )
          })}
        </div>
        <StepError
          show={attempted && !brief.budgetBand}
          message="Please pick a budget band to continue."
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="brief-notes">Anything else I should know?</Label>
        <Textarea
          id="brief-notes"
          placeholder="Constraints, references you like, stakeholders involved, compliance needs."
          rows={4}
          value={brief.notes}
          onChange={(e) => update({ notes: e.target.value })}
        />
      </div>
    </div>
  )

  const stepFive = (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-muted-foreground">
        Review everything below. Use the Edit buttons to jump back to any step — answers are kept.
      </p>

      <Card className="rounded-xl border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
              Project Basics
            </h3>
            <Button variant="ghost" size="sm" className="h-9 text-primary" onClick={() => goTo(0)}>
              Edit
            </Button>
          </div>
          <dl className="mt-3">
            <AnswerRow label="Project type" value={PROJECT_TYPE_LABELS[brief.projectType] ?? ''} />
            <AnswerRow label="Title" value={brief.title} />
            <AnswerRow label="Idea" value={brief.idea} />
          </dl>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <Target className="h-4 w-4 text-primary" aria-hidden="true" />
              Goals & Scope
            </h3>
            <Button variant="ghost" size="sm" className="h-9 text-primary" onClick={() => goTo(1)}>
              Edit
            </Button>
          </div>
          <dl className="mt-3">
            <AnswerRow label="Primary goal" value={brief.goal} />
            <AnswerRow label="Target audience" value={brief.audience} />
            <AnswerRow label="Key features" value={brief.features} />
            <AnswerRow label="Scope notes" value={brief.scopeNotes} />
          </dl>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <ListChecks className="h-4 w-4 text-primary" aria-hidden="true" />
              Requirements
            </h3>
            <Button variant="ghost" size="sm" className="h-9 text-primary" onClick={() => goTo(2)}>
              Edit
            </Button>
          </div>
          <dl className="mt-3">
            <AnswerRow label="Budget range" value={brief.budgetRange} />
            <AnswerRow label="Tech preferences" value={brief.techPrefs} />
            <AnswerRow label="Existing assets" value={brief.assets} />
          </dl>
        </CardContent>
      </Card>

      <Card className="rounded-xl border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
              Timeline & Budget
            </h3>
            <Button variant="ghost" size="sm" className="h-9 text-primary" onClick={() => goTo(3)}>
              Edit
            </Button>
          </div>
          <dl className="mt-3">
            <AnswerRow label="Desired start" value={formatDate(brief.startDate)} />
            <AnswerRow label="Deadline" value={formatDate(brief.deadline)} />
            <AnswerRow label="Budget band" value={brief.budgetBand} />
            <AnswerRow label="Notes" value={brief.notes} />
          </dl>
        </CardContent>
      </Card>
    </div>
  )

  const stepContent = [stepOne, stepTwo, stepThree, stepFour, stepFive][step]
  const stepTitles = [
    'Project Basics',
    'Goals & Scope',
    'Requirements',
    'Timeline & Budget',
    'Review & Submit',
  ]
  const isLast = step === STEPS.length - 1

  /* --------------------------------- Render --------------------------------- */

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-24 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-4xl px-4 pb-8 pt-14 sm:px-6 md:pb-10 md:pt-20">
          <Reveal>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Let&apos;s build something{' '}
              <span className="text-primary">great together.</span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Five quick steps. Your answers are saved as a draft in this browser, so you can
              leave and come back anytime.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Project brief wizard">
        <div className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6">
          <Reveal delay={0.06}>{stepper}</Reveal>

          <Reveal delay={0.1} className="mt-8">
            <Card className="rounded-xl border-border shadow-warm dark:shadow-dusk">
              <CardContent className="p-6 sm:p-8">
                <h2 className="sr-only">{stepTitles[step]}</h2>
                {stepContent}

                {isLast && (<div className="my-4 grid gap-3 sm:grid-cols-2"><label>Your name<input className="block w-full rounded border p-2" autoComplete="name" maxLength={200} value={name} onChange={e=>setName(e.target.value)} required/></label><label>Reply email<input className="block w-full rounded border p-2" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label></div>)}
                {/* Footer actions */}
                <div className="mt-8 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {step === 0 ? (
                    <Button
                      variant="ghost"
                      onClick={saveDraft}
                      className="h-11 rounded-lg px-4 text-foreground/80 hover:bg-foreground/5"
                    >
                      <Save className="mr-2 h-4 w-4" aria-hidden="true" />
                      Save & Continue Later
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => goTo(step - 1)}
                      className="h-11 rounded-lg px-4 text-foreground/80 hover:bg-foreground/5"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                      Back
                    </Button>
                  )}

                  {isLast ? (
                    <Button
                      disabled={sending || !name.trim() || !email.trim()} onClick={handleSubmitBrief}
                      className="cta-glow h-11 rounded-lg px-6 font-medium"
                    >
                      Submit Project Brief
                      <Send className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleNext}
                      className="cta-glow h-11 rounded-lg px-6 font-medium"
                    >
                      {step === 0 && 'Continue to Goals & Scope'}
                      {step === 1 && 'Continue to Requirements'}
                      {step === 2 && 'Continue to Timeline & Budget'}
                      {step === 3 && 'Review My Brief'}
                      <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  )
}
