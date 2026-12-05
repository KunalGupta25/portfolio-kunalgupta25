'use client'

import { useContent } from '@/components/cms/Content'

import { LegalPage, type LegalSectionData } from '@/components/site/LegalPage'

const sectionsFor = (email: string): LegalSectionData[] => [
  {
    id: 'acceptance-of-terms',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using kunalgupta25.me, you agree to these Terms of Service. If you do not agree with any part of them, please do not use the site.',
      'These terms apply to everyone who visits the site, submits a form, or books a consultation. Project engagements are additionally governed by the proposals, agreements, and invoices agreed with you directly — where those conflict with this page, the signed agreement wins.',
    ],
  },
  {
    id: 'use-of-the-site',
    title: 'Use of the Site',
    paragraphs: [
      'You are welcome to browse, read, and share links to this site. In using it, you agree to keep things lawful and to respect the site and its visitors.',
    ],
    bullets: [
      'Use the site only for lawful purposes and in a way that does not violate applicable laws or regulations.',
      'Do not attempt to gain unauthorized access to the site, its hosting, its accounts, or any connected systems.',
      'Do not interfere with the site\u2019s performance — no scraping at disruptive volumes, load testing, vulnerability attacks, or denial-of-service attempts.',
      'Do not submit false information, spam, or content that infringes the rights of others through any form on this site.',
    ],
  },
  {
    id: 'services',
    title: 'Services',
    paragraphs: [
      'This site describes services I offer: business website development, AI automation, white-label development, and related consultations.',
      'Descriptions, timelines, and examples on the site are indicative, not binding commitments. Concrete scope, deliverables, pricing, and deadlines are defined per project in a written proposal or agreement before work begins. Booking a consultation or submitting a brief does not by itself create an engagement.',
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    paragraphs: [
      'All content on this site — text, design, code, brand marks, and case studies — is owned by Kunal Gupta unless stated otherwise, and may not be copied or republished without permission.',
      'For client work, ownership of final deliverables is transferred as defined in the project agreement. Typically, clients receive full rights to the delivered product upon full payment, while I retain the right to reuse general techniques, boilerplate, and know-how developed along the way.',
    ],
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    paragraphs: [
      'The site and its content are provided on an "as is" basis, without warranties of any kind, express or implied — including fitness for a particular purpose or accuracy of information.',
      'To the maximum extent permitted by law, I am not liable for indirect, incidental, or consequential damages arising from your use of the site or reliance on its content. Liability for project engagements is limited to the fees paid for the specific engagement, as set out in the applicable project agreement.',
    ],
  },
  {
    id: 'changes-to-terms',
    title: 'Changes to Terms',
    paragraphs: [
      'These terms may be updated from time to time to reflect changes in the services or the law. The "Last updated" date at the top of this page always shows the current version.',
      'Continued use of the site after an update constitutes acceptance of the revised terms. Significant changes will be highlighted on the site where practical.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    paragraphs: [
      `Questions about these terms can be sent to ${email || 'the contact form'}. I aim to respond within 24 hours on working days.`,
    ],
  },
]

export function TermsView() {
  const { contact } = useContent()
  return <LegalPage title="Terms of Service" updated="Jan 16, 2025" sections={sectionsFor(contact.email)} />
}
