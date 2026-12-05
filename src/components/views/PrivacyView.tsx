'use client'

import { useContent } from '@/components/cms/Content'

import { LegalPage, type LegalSectionData } from '@/components/site/LegalPage'

const sectionsFor = (email: string): LegalSectionData[] => [
  {
    id: 'overview',
    title: 'Overview',
    paragraphs: [
      'Privacy matters. This policy explains what information kunalgupta25.me collects, how it is used, and the choices you have. The short version: I collect only what is needed to respond to you, I never sell your data, and you can ask me to delete it at any time.',
      'This policy applies to the website kunalgupta25.me and every form on it — contact messages, project briefs, and consultation bookings. It does not cover third-party services linked from this site; those have their own policies.',
    ],
  },
  {
    id: 'information-i-collect',
    title: 'Information I Collect',
    paragraphs: [
      'I collect the minimum information required to understand your request and reply to it. There are no tracking ads or analytics profiles built around you as an individual.',
    ],
    bullets: [
      'Identity and contact details you provide — such as your name, email address, and any other contact information you choose to share.',
      'Project details or messages you share — briefs, ideas, budgets, timelines, files, and the content of conversations about your work.',
      'Information you submit through forms — for example, a preferred consultation date, time slot, and any pre-call notes.',
      'Technical data your browser sends by default, such as IP address and user agent, when needed to keep the site secure and reliable.',
    ],
  },
  {
    id: 'how-i-use-information',
    title: 'How I Use Information',
    paragraphs: [
      'Your information is used only for the purpose it was shared for, and for the basic operation of this site.',
    ],
    bullets: [
      'To respond to your messages, project briefs, and booking requests.',
      'To prepare proposals, estimates, and consultation calls you asked for.',
      'To deliver and support projects you engage me for, and to keep records required for billing.',
      'To improve the site — for example, understanding which pages are useful — in aggregate, without building personal profiles.',
    ],
  },
  {
    id: 'data-sharing',
    title: 'Data Sharing',
    paragraphs: [
      'I do not sell, rent, or trade your personal information. Ever.',
      'Your details are shared only with the services required to run the site and deliver work — such as email hosting, calendar scheduling, and payment providers — and only to the extent needed for them to function. When a project involves your team, an agency, or a white-label partner, information is shared strictly within that engagement.',
      'Information may be disclosed if the law requires it — for example, in response to a valid legal request.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    paragraphs: [
      'You have real control over your data, and exercising these rights is as simple as sending one email.',
    ],
    bullets: [
      'Access — ask what information about you I hold and receive a copy of it.',
      'Correction — ask me to fix details that are inaccurate or incomplete.',
      'Deletion — ask me to delete your information; I will remove it unless I am legally required to keep it.',
      'Withdrawal — withdraw consent for future communication at any time, without affecting past processing.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    paragraphs: [
      `Questions about this policy, or any request under "Your Rights", can be sent to ${email || 'the contact form'}. I aim to respond within 24 hours on working days.`,
    ],
  },
]

export function PrivacyView() {
  const { contact } = useContent()
  return <LegalPage title="Privacy Policy" updated="Jan 16, 2025" sections={sectionsFor(contact.email)} />
}
