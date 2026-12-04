/* Client Portal Suite — static demo data (localStorage only, no DB). */

export type TimelineStatus = 'Complete' | 'In Progress' | 'Upcoming'

export interface PortalTimelineStep {
  stage: string
  date: string
  status: TimelineStatus
}

export interface PortalTask {
  id: string
  label: string
  done: boolean
  due?: string
}

export interface PortalProject {
  id: string
  name: string
  status: string
  progress: number
  started: string
  summary: string
  milestonesDone: number
  milestonesTotal: number
  timeline: PortalTimelineStep[]
  tasks: PortalTask[]
}

export interface PortalFile {
  id: string
  name: string
  type: string
  updated: string
  size: string | null
  status: string
  projectId: string
}

export interface PortalFeedbackItem {
  id: string
  item: string
  version: string | null
  status: string
  comments: number
  date: string
}

export interface PortalApprovalItem {
  id: string
  item: string
  requested: string
  status: string
}

export interface PortalInvoice {
  id: string
  number: string
  project: string
  issued: string
  due: string
  amount: string
  status: string
}

export interface PortalMessage {
  id: string
  author: 'client' | 'kunal'
  text: string
  time: string
}

export interface PortalThread {
  id: string
  subject: string
  date: string
  unread: number
  messages: PortalMessage[]
}

/* ------------------------------- Projects -------------------------------- */

export const portalProjects: PortalProject[] = [
  {
    id: 'website-redesign',
    name: 'Business Website Redesign',
    status: 'In Progress',
    progress: 72,
    started: 'Jan 18, 2025',
    summary:
      'A full redesign of the Acme Co. marketing site — modernized visual language, faster pages, and a conversion-focused structure. Currently in the development build phase with staging ready for review.',
    milestonesDone: 12,
    milestonesTotal: 17,
    timeline: [
      { stage: 'Project Kickoff', date: 'Jan 18, 2025', status: 'Complete' },
      { stage: 'Design Delivery', date: 'Feb 03, 2025', status: 'Complete' },
      { stage: 'Development', date: 'Feb 12, 2025', status: 'In Progress' },
      { stage: 'Review & Testing', date: 'Feb 20, 2025', status: 'Upcoming' },
      { stage: 'Launch', date: 'Feb 28, 2025', status: 'Upcoming' },
    ],
    tasks: [
      { id: 't1', label: 'Finalize homepage hero copy', done: true, due: 'Jan 24' },
      { id: 't2', label: 'Review inner page designs', done: true, due: 'Feb 04' },
      { id: 't3', label: 'Provide brand asset files', done: true, due: 'Jan 30' },
      { id: 't4', label: 'Approve development build (staging)', done: false, due: 'Feb 14' },
      { id: 't5', label: 'Confirm go-live checklist', done: false, due: 'Feb 22' },
    ],
  },
  {
    id: 'automation-dashboard',
    name: 'AI Automation Dashboard',
    status: 'Review',
    progress: 90,
    started: 'Jan 25, 2025',
    summary:
      'An internal dashboard that surfaces lead flow, automation runs and invoice status in one place. Feature-complete and in final review before handover.',
    milestonesDone: 9,
    milestonesTotal: 10,
    timeline: [
      { stage: 'Project Kickoff', date: 'Jan 25, 2025', status: 'Complete' },
      { stage: 'Design Delivery', date: 'Feb 01, 2025', status: 'Complete' },
      { stage: 'Development', date: 'Feb 10, 2025', status: 'Complete' },
      { stage: 'Review & Testing', date: 'Feb 14, 2025', status: 'In Progress' },
      { stage: 'Handover', date: 'Feb 20, 2025', status: 'Upcoming' },
    ],
    tasks: [
      { id: 't1', label: 'Approve dashboard layout', done: true, due: 'Feb 02' },
      { id: 't2', label: 'Confirm KPI definitions', done: true, due: 'Feb 05' },
      { id: 't3', label: 'UAT pass on lead pipeline view', done: false, due: 'Feb 15' },
      { id: 't4', label: 'Sign off handover documentation', done: false, due: 'Feb 19' },
    ],
  },
]

/* --------------------------------- Files --------------------------------- */

export const portalFiles: PortalFile[] = [
  { id: 'f1', name: 'Design HDI', type: 'Folder', updated: 'Feb 03', size: null, status: 'Latest', projectId: 'website-redesign' },
  { id: 'f2', name: 'Homepage Hero', type: 'PNG', updated: 'Feb 03', size: '2.4 MB', status: 'For Review', projectId: 'website-redesign' },
  { id: 'f3', name: 'Brand Assets.zip', type: 'ZIP', updated: 'Jan 30', size: '12.4 MB', status: 'Approved', projectId: 'website-redesign' },
  { id: 'f4', name: 'Homepage v1', type: 'HTML', updated: 'Jan 28', size: '1.2 MB', status: 'In Review', projectId: 'website-redesign' },
  { id: 'f5', name: 'Contact_Draft.docx', type: 'DOCX', updated: 'Jan 18', size: '1.9 MB', status: 'Approved', projectId: 'website-redesign' },
  { id: 'f6', name: 'Dashboard Wireframes', type: 'PNG', updated: 'Feb 02', size: '3.1 MB', status: 'Approved', projectId: 'automation-dashboard' },
  { id: 'f7', name: 'Lead Pipeline Mockup', type: 'PNG', updated: 'Jan 31', size: '1.8 MB', status: 'Approved', projectId: 'automation-dashboard' },
]

/* --------------------------- Feedback & approvals ------------------------- */

export const portalFeedback: PortalFeedbackItem[] = [
  { id: 'fb1', item: 'Homepage', version: 'v2', status: 'Change Requested', comments: 4, date: 'Feb 03' },
  { id: 'fb2', item: 'Inner Pages', version: 'v1', status: 'Approved', comments: 2, date: 'Feb 01' },
  { id: 'fb3', item: 'Development Build (Staging)', version: null, status: 'In Review', comments: 3, date: 'Jan 30' },
]

export const portalFeedbackCount = 18
export const portalApprovalsCount = 12

export const portalApprovals: PortalApprovalItem[] = [
  { id: 'ap1', item: 'Homepage Hero Visuals', requested: 'Feb 02', status: 'Pending' },
  { id: 'ap2', item: 'Contact Page Copy', requested: 'Feb 01', status: 'Pending' },
  { id: 'ap3', item: 'Brand Color Palette', requested: 'Jan 30', status: 'Approved' },
  { id: 'ap4', item: 'Site Navigation Structure', requested: 'Jan 28', status: 'Approved' },
]

/* -------------------------------- Invoices -------------------------------- */

export const portalInvoices: PortalInvoice[] = [
  { id: 'inv12', number: 'INV-0012', project: 'Business Website Redesign', issued: 'Jan 20, 2025', due: 'Feb 20, 2025', amount: '₹1,50,000', status: 'Paid' },
  { id: 'inv11', number: 'INV-0011', project: 'Automation Dashboard', issued: 'Jan 25, 2025', due: 'Feb 28, 2025', amount: '₹90,000', status: 'Paid' },
  { id: 'inv10', number: 'INV-0010', project: 'Project Discovery & Planning', issued: 'Dec 28, 2024', due: 'Dec 31, 2024', amount: '₹50,000', status: 'Paid' },
]

/* -------------------------------- Support --------------------------------- */

export const portalThreads: PortalThread[] = [
  {
    id: 'th1',
    subject: 'Website Go-Live: Next Steps',
    date: 'Feb 04',
    unread: 2,
    messages: [
      { id: 'm1', author: 'client', text: 'Hi Kunal, the staging build looks great. What are the next steps for going live?', time: 'Feb 04, 10:12 AM' },
      { id: 'm2', author: 'kunal', text: 'Sure, happy to help! Go-live is planned for Feb 28 — I will handle DNS, SSL and the final QA pass.', time: 'Feb 04, 10:40 AM' },
      { id: 'm3', author: 'client', text: 'Perfect. Should we schedule a walkthrough before launch?', time: 'Feb 04, 11:02 AM' },
    ],
  },
  {
    id: 'th2',
    subject: 'Domain & Hosting Setup',
    date: 'Feb 01',
    unread: 0,
    messages: [
      { id: 'm1', author: 'client', text: 'Can we use our existing domain acme.co for the new site?', time: 'Feb 01, 9:15 AM' },
      { id: 'm2', author: 'kunal', text: 'Sure, happy to help! Yes — I will point the DNS records to the new hosting during the launch window.', time: 'Feb 01, 9:48 AM' },
    ],
  },
  {
    id: 'th3',
    subject: 'Additional Feature Request',
    date: 'Jan 28',
    unread: 0,
    messages: [
      { id: 'm1', author: 'client', text: 'Could we add a careers section to the new site?', time: 'Jan 28, 3:20 PM' },
      { id: 'm2', author: 'kunal', text: 'Sure, happy to help! I will scope it and share an estimate within 24 hours.', time: 'Jan 28, 4:05 PM' },
    ],
  },
  {
    id: 'th4',
    subject: 'General Support',
    date: 'Jan 20',
    unread: 0,
    messages: [
      { id: 'm1', author: 'client', text: 'Invoice INV-0012 received — payment has been sent.', time: 'Jan 20, 12:30 PM' },
      { id: 'm2', author: 'kunal', text: 'Sure, happy to help! Confirmed, thank you — the receipt is attached to INV-0012.', time: 'Jan 20, 1:14 PM' },
    ],
  },
]

/* ------------------------------ Notifications ------------------------------ */

export const portalNotifications = [
  { id: 'n1', title: 'New file uploaded: Homepage Hero', time: '2h ago' },
  { id: 'n2', title: 'Invoice INV-0012 marked as paid', time: 'Yesterday' },
  { id: 'n3', title: 'Kunal replied in Support', time: '2 days ago' },
]

/* --------------------------------- Landing --------------------------------- */

export const portalFeatures = [
  {
    title: 'Project Collaboration',
    description: 'A shared workspace per project — timelines, tasks and milestones your whole team can follow.',
  },
  {
    title: 'Deliverables & Approvals',
    description: 'Every file, version and approval request in one place, with clear review statuses.',
  },
  {
    title: 'Invoicing & Payments',
    description: 'Invoices, due dates and payment status — always visible, no email archaeology.',
  },
  {
    title: 'Direct Support',
    description: 'Message me directly about any project. Fast answers, no ticket queues.',
  },
]
