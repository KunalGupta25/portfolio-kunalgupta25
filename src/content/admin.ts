/* Admin Dashboard & CMS Suite — static demo data (localStorage only, no DB). */

export interface AdminLead {
  id: string
  name: string
  company: string
  service: string
  value: string
  status: 'New' | 'In Progress' | 'Qualified' | 'Won' | 'Lost'
  lastActivity: string
}

export interface AdminProjectRow {
  id: string
  title: string
  category: string
  featured: boolean
  status: 'Published' | 'Draft'
  updated: string
}

export interface AdminAutomation {
  id: string
  name: string
  description: string
  category: string
  status: 'Published' | 'Draft'
  runs: string
}

export interface AdminInvoice {
  id: string
  number: string
  client: string
  service: string
  amount: string
  status: 'Paid' | 'Pending'
  issued: string
}

export interface AdminBooking {
  id: string
  client: string
  type: string
  date: string
  time: string
  status: 'Confirmed' | 'Pending'
}

export interface AdminPost {
  id: string
  title: string
  category: string
  status: 'Published' | 'Draft'
  views: string
  date: string
}

/* -------------------------------- Overview -------------------------------- */

export const adminStats = [
  { label: 'Total Leads', value: '42', delta: '+6 this month', trend: [3, 5, 4, 7, 6, 9, 8] },
  { label: 'Automations', value: '18', delta: '+2 this month', trend: [4, 4, 6, 7, 9, 11, 12] },
  { label: 'Active Projects', value: '8', delta: '2 closing soon', trend: [5, 6, 5, 7, 6, 8, 8] },
  { label: 'Monthly Revenue', value: '₹1,24,000', delta: '+18% vs last month', trend: [4, 6, 5, 8, 7, 10, 12] },
]

export const leadsOverTime = [
  { month: 'Aug', leads: 2 },
  { month: 'Sep', leads: 4 },
  { month: 'Oct', leads: 3 },
  { month: 'Nov', leads: 7 },
  { month: 'Dec', leads: 6 },
  { month: 'Jan', leads: 9 },
]

export const leadsBySource = [
  { name: 'Referrals', value: 40 },
  { name: 'Portfolio', value: 25 },
  { name: 'LinkedIn', value: 17 },
  { name: 'AI Lab', value: 10 },
  { name: 'Other', value: 8 },
]

export const adminActivity = [
  { id: 'a1', text: 'New lead added — Sneha Kulkarni (Verve Studio)', time: '12 min ago' },
  { id: 'a2', text: 'Automation run — Email Follow-up Agent sent 24 emails', time: '1 h ago' },
  { id: 'a3', text: 'Invoice INV-2044 paid — ₹95,000 (Northwind Retail)', time: '3 h ago' },
  { id: 'a4', text: 'Blog post updated — Building a Personal Knowledge Agent with MCP', time: 'Yesterday' },
  { id: 'a5', text: 'Booking confirmed — Technical Consultation, Feb 06, 2:00 PM', time: 'Yesterday' },
]

/* -------------------------------- Leads/CRM -------------------------------- */

export const adminLeads: AdminLead[] = [
  { id: 'l1', name: 'Rohit Sharma', company: 'Acme Digital', service: 'Business Website', value: '₹1,50,000', status: 'In Progress', lastActivity: '2 h ago' },
  { id: 'l2', name: 'Priya Nair', company: 'BrightEdge Labs', service: 'AI Automation', value: '₹1,18,500', status: 'Qualified', lastActivity: '5 h ago' },
  { id: 'l3', name: 'Arjun Mehta', company: 'BrightEdge', service: 'Web App', value: '₹1,85,000', status: 'Won', lastActivity: 'Yesterday' },
  { id: 'l4', name: 'Sneha Kulkarni', company: 'Verve Studio', service: 'White-Label Development', value: '₹2,10,000', status: 'New', lastActivity: '12 min ago' },
  { id: 'l5', name: 'Vikram Singh', company: 'Northwind Retail', service: 'Business Website', value: '₹95,000', status: 'Won', lastActivity: 'Feb 03' },
  { id: 'l6', name: 'Ananya Rao', company: 'FinEdge', service: 'AI Automation', value: '₹1,32,000', status: 'In Progress', lastActivity: 'Feb 02' },
  { id: 'l7', name: 'Kabir Malhotra', company: 'Studio 9', service: 'Web App', value: '₹78,000', status: 'Lost', lastActivity: 'Jan 30' },
  { id: 'l8', name: 'Meera Iyer', company: 'CraftCart', service: 'Business Website', value: '₹1,05,000', status: 'Qualified', lastActivity: 'Jan 29' },
  { id: 'l9', name: 'Dev Patel', company: 'TechLoop', service: 'AI Automation', value: '₹1,44,000', status: 'New', lastActivity: 'Jan 28' },
  { id: 'l10', name: 'Ishaan Verma', company: 'Vertex Clinics', service: 'Business Website', value: '₹88,000', status: 'Won', lastActivity: 'Jan 26' },
]

/* ---------------------------- Projects / Content ---------------------------- */

export const adminProjects: AdminProjectRow[] = [
  { id: 'p1', title: 'Anil Agro', category: 'Business Website', featured: true, status: 'Published', updated: 'Feb 03, 2025' },
  { id: 'p2', title: 'Plexi AI Study Hub', category: 'AI & Automation', featured: true, status: 'Published', updated: 'Feb 02, 2025' },
  { id: 'p3', title: 'NoteRootAI', category: 'Tools & Productivity', featured: false, status: 'Published', updated: 'Jan 30, 2025' },
  { id: 'p4', title: 'AI Experiments', category: 'AI & Automation', featured: false, status: 'Published', updated: 'Jan 30, 2025' },
  { id: 'p5', title: 'Invoice Processing Automation', category: 'AI & Automation', featured: false, status: 'Published', updated: 'Jan 28, 2025' },
  { id: 'p6', title: 'AI Lead Qualification', category: 'AI & Automation', featured: true, status: 'Published', updated: 'Jan 27, 2025' },
  { id: 'p7', title: 'Content Repurposing Engine', category: 'AI & Automation', featured: false, status: 'Published', updated: 'Jan 25, 2025' },
  { id: 'p8', title: 'Personal Knowledge Agent', category: 'Tools & Productivity', featured: false, status: 'Published', updated: 'Jan 24, 2025' },
  { id: 'p9', title: 'Portfolio CMS', category: 'Web Apps', featured: false, status: 'Published', updated: 'Jan 22, 2025' },
  { id: 'p10', title: 'Agentic Research Assistant', category: 'AI & Automation', featured: false, status: 'Published', updated: 'Jan 20, 2025' },
  { id: 'p11', title: 'Booking & Billing Portal', category: 'Web Apps', featured: false, status: 'Draft', updated: 'Jan 18, 2025' },
  { id: 'p12', title: 'Client Portal Suite', category: 'Web Apps', featured: false, status: 'Draft', updated: 'Jan 16, 2025' },
]

/* -------------------------------- Blog CMS --------------------------------- */

export const adminPosts: AdminPost[] = [
  { id: 'b1', title: 'Building a Personal Knowledge Agent with MCP', category: 'AI & ML', status: 'Published', views: '6.2k', date: 'Dec 26, 2024' },
  { id: 'b2', title: 'Building an AI Automation Workflow for My Freelance Business', category: 'AI & ML', status: 'Published', views: '6.2k', date: 'Jan 16, 2025' },
  { id: 'b3', title: 'From Idea to Prototype: How I Ship AI Project Workflows', category: 'Development', status: 'Published', views: '3.8k', date: 'Jan 08, 2025' },
  { id: 'b4', title: 'Lessons from Building and Shipping Side Projects', category: 'Career', status: 'Published', views: '2.9k', date: 'Dec 30, 2024' },
  { id: 'b5', title: 'Automations for Real Businesses', category: 'Product', status: 'Published', views: '2.1k', date: 'Dec 18, 2024' },
  { id: 'b6', title: 'Draft: Notes on Grounded LLM Answers', category: 'Experiments', status: 'Draft', views: '—', date: 'Feb 02, 2025' },
]

export const blogEditorBody = `Overview

This post walks through the exact automation workflow I use to capture leads, parse them with AI, and follow up without touching a spreadsheet.

1. Capture the Lead

Every inquiry — contact form, consultation booking or DM — lands in a single intake queue with source metadata attached.

2. Parse with AI

A lightweight LLM step extracts project type, scope hints and urgency, then scores the lead against my service catalog.

3. Generate a Proposal

A templated proposal is drafted from the parsed fields and my rate card, ready for a human pass before sending.

4. Draft & Send

The drafted email drops into my drafts folder. Nothing goes out without a 30-second review.

5. Track Replies

Replies are threaded back into the CRM and overdue follow-ups are flagged automatically.`

/* ------------------------------- Automations ------------------------------- */

export const adminAutomations: AdminAutomation[] = [
  { id: 'au1', name: 'Lead-to-CRM Automation', description: 'New inquiries are enriched, scored and pushed into the CRM pipeline automatically.', category: 'AI Agents', status: 'Published', runs: '412 runs' },
  { id: 'au2', name: 'Email Follow-up Agent', description: 'Sends context-aware follow-ups to warm leads and revives threads that went quiet.', category: 'AI Agents', status: 'Published', runs: '1,180 emails' },
  { id: 'au3', name: 'Invoice Generation', description: 'Drafts invoices from accepted quotes and emails them with payment links attached.', category: 'Billing', status: 'Published', runs: '36 invoices' },
  { id: 'au4', name: 'Lead Scoring Agent', description: 'RAG-scored qualification that ranks every inbound lead against past won projects.', category: 'RAG', status: 'Published', runs: '298 runs' },
  { id: 'au5', name: 'Content Repurposing Engine', description: 'Turns long-form posts into social snippets, newsletters and changelog entries.', category: 'AI Agents', status: 'Published', runs: '74 outputs' },
  { id: 'au6', name: 'Meeting Notes Summarizer', description: 'Transcribes consultation calls into action items and CRM notes.', category: 'RAG', status: 'Published', runs: '52 calls' },
  { id: 'au7', name: 'Booking Reminder Bot', description: 'Sends confirmation and reminder messages for scheduled consultation calls.', category: 'Billing', status: 'Published', runs: '126 reminders' },
  { id: 'au8', name: 'Daily Metrics Digest', description: 'A morning snapshot of leads, revenue and automation health, straight to inbox.', category: 'Productivity', status: 'Draft', runs: 'Not scheduled' },
]

/* --------------------------- Bookings & Billing ----------------------------- */

export const adminBillingSummary = [
  { label: 'Pending', value: '₹3,24,000' },
  { label: 'Received', value: '₹2,62,000' },
  { label: 'Upcoming', value: '₹62,000' },
  { label: 'Overdue', value: '₹0' },
]

export const adminInvoices: AdminInvoice[] = [
  { id: 'i1', number: 'INV-2044', client: 'Northwind Retail', service: 'Business Website', amount: '₹95,000', status: 'Paid', issued: 'Feb 03, 2025' },
  { id: 'i2', number: 'INV-2043', client: 'Acme Digital', service: 'Business Website Redesign', amount: '₹1,50,000', status: 'Paid', issued: 'Jan 20, 2025' },
  { id: 'i3', number: 'INV-2042', client: 'BrightEdge Labs', service: 'AI Automation', amount: '₹1,18,500', status: 'Pending', issued: 'Feb 01, 2025' },
  { id: 'i4', number: 'INV-2041', client: 'Vertex Clinics', service: 'Business Website', amount: '₹88,000', status: 'Paid', issued: 'Jan 26, 2025' },
  { id: 'i5', number: 'INV-2040', client: 'FinEdge', service: 'AI Automation', amount: '₹1,32,000', status: 'Pending', issued: 'Feb 02, 2025' },
  { id: 'i6', number: 'INV-2039', client: 'CraftCart', service: 'Discovery & Planning', amount: '₹62,000', status: 'Pending', issued: 'Feb 05, 2025' },
]

export const adminBookings: AdminBooking[] = [
  { id: 'bk1', client: 'Priya Nair — BrightEdge Labs', type: 'Technical Consultation', date: 'Feb 06, 2025', time: '2:00 PM IST', status: 'Confirmed' },
  { id: 'bk2', client: 'Dev Patel — TechLoop', type: 'Project Discussion', date: 'Feb 07, 2025', time: '11:00 AM IST', status: 'Confirmed' },
  { id: 'bk3', client: 'Meera Iyer — CraftCart', type: 'Project Discussion', date: 'Feb 10, 2025', time: '4:00 PM IST', status: 'Pending' },
  { id: 'bk4', client: 'Ananya Rao — FinEdge', type: 'Career & Mentorship', date: 'Feb 12, 2025', time: '6:00 PM IST', status: 'Confirmed' },
]

/* ------------------------------ Site settings ------------------------------ */

export const adminSettingsDefaults = {
  siteTitle: 'kunalgupta25.me',
  tagline: 'I build websites, AI applications, and automations for businesses and teams.',
  contactEmail: 'kunal@kunalgupta25.me',
  themeDefault: 'Light',
  availability: 'Available for projects',
}
