'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  Compass,
  Github,
  Handshake,
  Hammer,
  Linkedin,
  Mail,
  Send,
  Twitter,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Reveal, Stagger, StaggerItem } from '@/components/site/Reveal'
import { IdeaBanner } from '@/components/site/IdeaBanner'
import { contact } from '@/content/site'

/* ------------------------------- Validation ------------------------------- */

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().email('Please enter a valid email address.'),
  projectType: z.string().min(1, 'Please select a project type.'),
  message: z
    .string()
    .min(20, 'Please describe your project in at least 20 characters.')
    .max(1200, 'Message cannot exceed 1200 characters.'),
})

type ContactFormValues = z.infer<typeof contactSchema>

const PROJECT_TYPES = [
  'Business Website',
  'Web Application',
  'AI Automation',
  'Consultation',
  'Other',
] as const

/* ------------------------------ Reach links ------------------------------- */

const reachLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/kunalgupta25',
    href: 'https://www.linkedin.com/in/kunalgupta25',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/kunalgupta25',
    href: 'https://github.com/kunalgupta25',
  },
  {
    icon: Twitter,
    label: 'X / Twitter',
    value: '@kunalgupta25',
    href: 'https://x.com/kunalgupta25',
  },
]

const expectations = [
  {
    title: 'Project inquiries',
    detail: 'I reply to every project inquiry within 24 hours on working days.',
  },
  {
    title: 'Availability',
    detail: 'Open to internships and full-time roles from 2027.',
  },
  {
    title: 'Collaboration',
    detail: 'Happy to work with teams, studios, and white-label partners.',
  },
]

const miniSteps = [
  {
    icon: Compass,
    title: 'Discovery & Alignment',
    description:
      'A short call or brief review to understand your goals, scope, and what success looks like.',
  },
  {
    icon: Hammer,
    title: 'Build & Collaborate',
    description:
      'Working previews, regular updates, and fast feedback loops while the project takes shape.',
  },
  {
    icon: Handshake,
    title: 'Deliver & Support',
    description:
      'Launch, handover with documentation, and support after go-live so nothing breaks quietly.',
  },
]

/* ------------------------------- Field shell ------------------------------ */

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-xs font-medium text-destructive">
      {message}
    </p>
  )
}

/* ------------------------------- Contact view ----------------------------- */

export function ContactView() {
  const [sending, setSending] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      projectType: '',
      message: '',
    },
  })


  const onSubmit = async (_values: ContactFormValues) => {
    setSending(true)
    // Simulated send — the production site posts to a mail/CRM endpoint.
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSending(false)
    toast.success("Message sent — I'll reply within 24 hours")
    reset()
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="glow-blob -top-24 right-1/4 h-56 w-56 bg-pine/15 dark:bg-brass/20"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-14 sm:px-6 md:pb-14 md:pt-20">
          <Reveal>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Let&apos;s Work Together —{' '}
              <span className="text-primary">
                Have a project, idea, or question?
              </span>
            </h1>
            <p className="mt-4 max-w-2xl font-display-italic text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Tell me what you are building — or what you need built — and I will get back to
              you with a clear next step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + side column */}
      <section aria-label="Contact form and channels">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          {/* Send a message */}
          <Reveal>
            <Card className="h-full rounded-xl border-border shadow-warm dark:shadow-dusk">
              <CardContent className="p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  Send a Message
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill this in and it lands straight in my inbox.
                </p>

                <form
                  noValidate
                  onSubmit={handleSubmit(onSubmit)}
                  className="mt-6 flex flex-col gap-5"
                  aria-label="Contact form"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-name">Your Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="e.g. Priya Sharma"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        {...register('name')}
                      />
                      <FieldError message={errors.name?.message} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="contact-email">Email Address</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact-type">Project Type</Label>
                    <Controller
                      control={control}
                      name="projectType"
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange}>
                          <SelectTrigger
                            id="contact-type"
                            aria-invalid={Boolean(errors.projectType)}
                            className="w-full"
                          >
                            <SelectValue placeholder="Select a project type" />
                          </SelectTrigger>
                          <SelectContent>
                            {PROJECT_TYPES.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <FieldError message={errors.projectType?.message} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <Controller
                      control={control}
                      name="message"
                      render={({ field }) => (
                        <>
                          <div className="flex items-baseline justify-between gap-3">
                            <Label htmlFor="contact-message">Message</Label>
                            <span
                              className="text-xs tabular-nums text-muted-foreground"
                              aria-live="polite"
                            >
                              {(field.value ?? '').length}/1200
                            </span>
                          </div>
                          <Textarea
                            id="contact-message"
                            placeholder="What are you building? Share goals, scope, timelines — anything that helps."
                            rows={6}
                            maxLength={1200}
                            aria-invalid={Boolean(errors.message)}
                            {...field}
                          />
                        </>
                      )}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      type="submit"
                      disabled={sending}
                      className="cta-glow h-11 rounded-lg px-6 font-medium"
                    >
                      {sending ? (
                        <>
                          Sending
                          <span className="sr-only">, please wait</span>
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Typically replied to within 24 hours.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </Reveal>

          {/* Side column */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.08}>
              <Card className="rounded-xl border-border">
                <CardContent className="flex flex-col gap-3 p-6">
                  <h2 className="font-display text-lg font-semibold tracking-tight">
                    Other Ways to Reach Me
                  </h2>
                  <ul className="flex flex-col gap-2">
                    {reachLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.href.startsWith('mailto') ? undefined : '_blank'}
                          rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                          className="group flex items-center gap-3 rounded-lg border border-transparent p-2.5 transition-colors hover:border-border hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          aria-label={`${link.label}: ${link.value}`}
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <link.icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium">{link.label}</span>
                            <span className="block truncate text-xs text-muted-foreground">
                              {link.value}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.14}>
              <Card className="rounded-xl border-border">
                <CardContent className="flex flex-col gap-4 p-6">
                  <h2 className="font-display text-lg font-semibold tracking-tight">
                    Response Expectations
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {expectations.map((item) => (
                      <li key={item.title} className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-primary">{item.title}</span>
                        <span className="text-sm leading-relaxed text-muted-foreground">
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mini steps */}
      <section
        aria-label="What working together looks like"
        className="mt-12 border-y border-border/60 bg-card/40"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              From first message to working software
            </h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {miniSteps.map((step, index) => (
              <StaggerItem key={step.title}>
                <Card className="h-full rounded-xl border-border bg-background/60">
                  <CardContent className="flex flex-col gap-3 p-6">
                    <div className="flex items-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <step.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <IdeaBanner />
    </>
  )
}
