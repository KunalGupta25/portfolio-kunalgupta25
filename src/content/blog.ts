/* ---------------------------------- Types --------------------------------- */

export interface BlogSection {
  /** Stable id used for Table of Contents anchor scrolling */
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  /** Optional view count shown for flagship posts */
  views?: string
  featured?: boolean
  editorsPick?: boolean
  gradient: string
  glyph: string
  overview: string
  whatYouLearn: string[]
  /** Optional named step flow, e.g. "The Workflow at a Glance" */
  flowTitle?: string
  flowSteps?: string[]
  body: BlogSection[]
  lessons: string[]
}

/* ---------------------------------- Posts --------------------------------- */

export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-automation-workflow-freelance-business',
    title: 'Building an AI Automation Workflow for My Freelance Business',
    excerpt:
      'How I connected lead capture, AI parsing, proposal generation and follow-up tracking into one automation and gave myself about five hours back every week.',
    category: 'AI & ML',
    date: 'Jan 16, 2025',
    readTime: '12 min read',
    featured: true,
    editorsPick: true,
    gradient: 'from-bronze via-brass to-night',
    glyph: '<workflow/>',
    overview:
      'Freelancing is a dozen small jobs wearing one title — and most of them are repetitive. This post walks through the exact automation I built to handle the busiest part of my business: turning an inbound enquiry into a follow-up conversation without touching a keyboard. It runs on n8n, a couple of LLM steps, and a Google Sheet. Total build time: one weekend. Time saved: roughly five hours a week, every week after that.',
    whatYouLearn: [
      'How to map a freelance workflow before automating it',
      'Where AI genuinely helps — and where plain code is better',
      'Building a lead-to-first-draft pipeline in n8n',
      'Prompting for structured output you can actually parse',
      'Adding human checkpoints without killing the automation',
      'Measuring the real time savings after launch',
    ],
    flowTitle: 'The Workflow at a Glance',
    flowSteps: ['Capture the Lead', 'Parse with AI', 'Generate a Proposal', 'Draft & Send', 'Track Replies'],
    body: [
      {
        id: 'why-automate',
        heading: 'Why I Automated My Freelance Business',
        paragraphs: [
          'The honest trigger was embarrassment. A potential client emailed me on a Tuesday morning; I replied on Thursday. Not because I was busy building — because I was busy doing the administrative work that surrounds building: triaging enquiries, writing proposals, chasing replies, and re-typing the same project brief into different documents.',
          'None of that work requires creativity. It requires pattern recognition and consistency — which is exactly what AI is good at. So I picked the most repetitive, highest-frequency process I owned (new lead to first follow-up) and committed to automating it end to end.',
        ],
      },
      {
        id: 'mapping-first',
        heading: 'Map the Process Before Touching a Tool',
        paragraphs: [
          'My first rule now: no automation starts with opening a tool. I wrote my manual process down step by step and timed each step for a week. The result was clarifying — of the eleven steps I performed, only four needed judgment. The rest were transfer, format, and retype.',
          'That map became the specification. The automation would handle capture, parsing, drafting and tracking; I would keep the two decisions that actually matter — whether the lead is worth pursuing, and whether the draft sounds like me.',
        ],
        bullets: [
          'Steps needing judgment stay human: qualification and final send',
          'Steps that only move or reshape data get automated',
          'Every automated step needs a defined failure path',
        ],
      },
      {
        id: 'stack',
        heading: 'The Stack: n8n, LLM APIs, and a Sheet',
        paragraphs: [
          'I chose n8n as the backbone because workflows need to be visible and editable — a script in a repo is invisible to me three weeks later, but a node graph with logs is self-documenting. LLM calls are isolated into single-responsibility steps: one prompt does one job.',
          'The datastore is deliberately boring: a Google Sheet. For a one-person business, a sheet is a CRM, a proposal archive and an analytics dashboard. If this grows, the migration path is straightforward — but it does not need to grow yet, and that restraint saved a week of engineering.',
        ],
      },
      {
        id: 'at-a-glance',
        heading: 'The Workflow at a Glance',
        paragraphs: [
          'The pipeline has five stages. Each one is an isolated step with a clear contract, which made testing and debugging dramatically easier than building one giant prompt.',
        ],
        bullets: [
          'Capture the Lead — web form and inbox triggers normalize every enquiry into one payload',
          'Parse with AI — a single-purpose extraction prompt returns structured JSON: project type, scope signals, budget hints, urgency',
          'Generate a Proposal — a scoped template filled by AI with the parsed context, in my voice guide',
          'Draft & Send — the draft lands in my inbox as a review-ready email; I edit and send, or auto-send for small enquiries',
          'Track Replies — follow-ups are scheduled automatically; unanswered threads get polite nudges at day 3 and day 7',
        ],
      },
      {
        id: 'parse-with-ai',
        heading: 'Steps 1–2: Capture the Lead, Parse It with AI',
        paragraphs: [
          'The capture step matters more than it looks. Enquiries arrive through a website form, a reply to an old email, or a DM that someone forwards. Before automation, each channel meant a different manual retype. Now every source normalizes into the same JSON shape, so everything downstream handles exactly one format.',
          'For parsing, the key lesson was forcing structure. My first prompt returned eloquent prose and my workflow choked. The fix: define the JSON schema in the prompt, ask the model to return only JSON, and validate with a parser before the data moves on. Invalid output gets retried once, then routed to an "needs human" queue instead of breaking the run.',
        ],
      },
      {
        id: 'proposal-and-send',
        heading: 'Steps 3–4: Generate a Proposal, Draft & Send',
        paragraphs: [
          'The proposal step is template-driven, not model-driven. The structure — problem, approach, scope, timeline, price bands — is fixed. The AI fills the narrative sections using the parsed context and a voice guide of ten sentences that describe how I write. Structured scaffolding plus generative filling is far more reliable than asking a model to "write a proposal".',
          'Draft & Send keeps a human in the loop by design. Every draft arrives in my inbox with the parsed lead summary attached. I spend ninety seconds editing tone and pricing, and send. For template-fit small enquiries, a whitelist auto-sends after my edit window expires. The point was never to remove me — it was to compress thirty minutes of writing into ninety seconds of editing.',
        ],
      },
      {
        id: 'tracking',
        heading: 'Step 5: Track Replies and Close the Loop',
        paragraphs: [
          'Before automation, follow-up was entirely mood-based. Now every sent proposal gets a scheduled follow-up: a friendly nudge at day three, a final check-in at day seven, then the thread closes itself and the sheet logs the outcome.',
          'The reply tracker also feeds the qualification step. Leads that reply within an hour historically convert far better for me, so response speed became one of the AI scoring signals. The system literally teaches itself where my real customers come from.',
        ],
      },
      {
        id: 'numbers',
        heading: 'What This Saves Me Every Week',
        paragraphs: [
          'The unglamorous truth is that the numbers took three weeks to stabilize. After the edge cases settled, here is where things landed.',
        ],
        bullets: [
          'Lead-to-draft time: from about 30 minutes to under 5 minutes',
          'Proposal writing: from 30 minutes per proposal to 90 seconds of editing',
          'Follow-ups: 100% on schedule, versus "whenever I remembered"',
          'Total: roughly 5 hours per week returned to actual building',
        ],
      },
      {
        id: 'start-yours',
        heading: 'How to Start With Your Own Workflow',
        paragraphs: [
          'If you take one thing from this post: pick the process you repeat most, write down every step, and circle only the ones that move or reshape data. Automate those first, leave judgment to yourself, and put a human checkpoint before anything leaves your name.',
          'Your first version will be smaller than you want it to be. Ship it anyway. My v1 only handled form enquiries — the inbox trigger, the voice guide and the tracking loop all came from living with it for two weeks and feeling exactly what was still annoying.',
        ],
      },
    ],
    lessons: [
      'Map and time the manual process first — the map is the spec',
      'One prompt, one job: single-responsibility AI steps are debuggable',
      'Force structured output and validate it; prose output breaks pipelines',
      'Templates plus AI filling beats asking the model to write from scratch',
      'Keep judgment human — automate the transfers, not the decisions',
      'Ship v1 smaller than you want; the workflow will tell you what it needs',
    ],
  },
  {
    slug: 'personal-knowledge-agent-mcp',
    title: 'Building a Personal Knowledge Agent with MCP',
    excerpt:
      'Connecting an AI agent to my own notes, highlights and project docs with MCP — so answers come from my knowledge base, with citations, instead of generic internet filler.',
    category: 'AI & ML',
    date: 'Dec 26, 2024',
    readTime: '12 min read',
    featured: true,
    editorsPick: true,
    gradient: 'from-bronze via-brass to-night',
    glyph: '<mcp/>',
    overview:
      'MCP (Model Context Protocol) makes it straightforward to give an AI agent typed tools over your own data. This post covers how I built a personal knowledge agent: a local index over my notes and documents, a small set of MCP tools, and an agent that answers questions with citations to the exact note it used.',
    whatYouLearn: [
      'What MCP is and why typed tools beat raw prompt-stuffing',
      'Designing a small tool surface: search, fetch, summarize',
      'Keeping a knowledge index local-first',
      'Getting reliable citations from an agent',
    ],
    body: [
      {
        id: 'problem',
        heading: 'The Problem: My Knowledge Was Scattered',
        paragraphs: [
          'I have taken notes for years, and almost none of them were findable when I actually needed them. Highlights lived in one app, project decisions in another, and half-formed ideas in a folder I opened twice a year.',
          'A chatbot with internet access was useless for this — the answers I needed were in my own material. What I actually wanted was an agent with tools over my files: search, fetch, and summarize.',
        ],
      },
      {
        id: 'mcp-tools',
        heading: 'MCP Tools: Small and Typed',
        paragraphs: [
          'MCP lets you expose tools to a model in a structured, typed way. I resisted the urge to build twenty clever tools. Three were enough: search (semantic over the local index), fetch (full note by id), and summarize (condense a set of notes into a brief).',
          'Each tool returns its sources explicitly. That single design decision is what makes citations possible — the agent can only cite what a tool handed it.',
        ],
      },
      {
        id: 'local-index',
        heading: 'A Local-First Index',
        paragraphs: [
          'The index is a SQLite database with embeddings, rebuilt from markdown files on my machine. Nothing leaves the device except the model call itself, which matters both for privacy and for speed.',
          'The build script is dumb on purpose: walk folders, chunk files, embed, store. When my notes change, I rerun it. Version-controlled and boring beats clever and fragile.',
        ],
      },
      {
        id: 'results',
        heading: 'What It Changed',
        paragraphs: [
          'The compound effect is that my notes became searchable as a body of knowledge, not as files. Asking "what did I decide about auth for the portal project?" returns the decision note, the alternatives I considered, and the date — with citations.',
          'The surprise benefit was writing. Summarizing a set of related notes into a brief turns out to be a great first draft for essays and project retros, because the material is already mine.',
        ],
      },
    ],
    lessons: [
      'Three well-typed tools beat twenty clever ones',
      'Tools must return sources — citations fall out of that design',
      'Local-first keeps it fast, private and version-controllable',
      'The best RAG setup is the one over data you already trust',
    ],
  },
  {
    slug: 'idea-to-prototype-ai-workflows',
    title: 'From Idea to Prototype: How I Ship AI Project Workflows',
    excerpt:
      'The exact process I use to take an AI project idea to a working prototype in under two weeks: scoping, model selection, and cutting scope without cutting value.',
    category: 'Development',
    date: 'Jan 8, 2025',
    readTime: '9 min read',
    featured: true,
    editorsPick: true,
    gradient: 'from-ink via-pine to-fir',
    glyph: '<proto/>',
    overview:
      'AI prototypes die from two failures: never starting, and never stopping. This is the process I use to do both correctly — a two-week path from idea to something real that survives contact with users.',
    whatYouLearn: [
      'A repeatable scoping format for AI projects',
      'Choosing the boring model that gets you shipping',
      'Where to cut scope without cutting the demo value',
    ],
    body: [
      {
        id: 'scope',
        heading: 'Scope: One Sentence and One Demo',
        paragraphs: [
          'Every project starts with two constraints: describe it in one sentence, and define what the demo does in one user sentence. "A student uploads notes and gets a grounded quiz" is a project. "An AI study platform" is a direction.',
          'The one-sentence demo becomes the definition of done for the prototype. Everything not on that path is v2, no matter how tempting.',
        ],
      },
      {
        id: 'model-choice',
        heading: 'Choose the Boring Model First',
        paragraphs: [
          'The fastest prototype uses the most boring capable model behind a clean interface, so swapping later is one file. Model taste comes from shipped projects, not from benchmarks — and every hour spent optimizing model choice before the flow works is an hour stolen from the flow.',
          'I prototype with API calls wrapped in one module. If the prototype survives, that module becomes the seam where caching, fallbacks and evals get added.',
        ],
      },
      {
        id: 'cutting',
        heading: 'Cut Scope, Not Value',
        paragraphs: [
          'The prototype needs one golden path working end to end, handled edge cases can fail loudly. Auth can be a hardcoded user. The UI can be ugly. But the core loop — input, AI step, output, feedback — has to be real, because that loop is where every surprise lives.',
          'In practice, the golden path reveals the actual product questions: what the retrieval should return, where citations belong, what failure looks like. Those answers are worth more than any design polish.',
        ],
      },
    ],
    lessons: [
      'One sentence for the project, one sentence for the demo',
      'Boring model behind a swappable interface',
      'The golden path is the prototype — everything else is v2',
      'Ship to real users before you ship to real polish',
    ],
  },
  {
    slug: 'lessons-building-shipping-side-projects',
    title: 'Lessons from Building and Shipping Side Projects',
    excerpt:
      'A retrospective of the side projects that taught me the most, including the ones that flopped, and the rules I now follow before starting any new one.',
    category: 'Career',
    date: 'Dec 14, 2024',
    readTime: '8 min read',
    featured: true,
    editorsPick: true,
    gradient: 'from-pine via-fir to-ink',
    glyph: '<ship/>',
    overview:
      'Side projects are the best education in software — mostly because they are the only projects where every decision is yours. Looking back across the ones that worked and the ones that quietly died, the same lessons keep repeating.',
    whatYouLearn: [
      'Why finishing matters more than starting',
      'The role of a deadline you cannot negotiate with',
      'How to define success before you write code',
    ],
    body: [
      {
        id: 'finishing',
        heading: 'Finishing Is a Separate Skill',
        paragraphs: [
          'My earliest projects share a pattern: exciting first weekend, abandoned second week. Starting is fun because it is pure possibility; finishing is work because it is all consequences.',
          'The projects that shipped had one thing in common — a hard, external deadline. A friend who needed the tool. A demo day. A portfolio review. External deadlines convert "someday" into a date, and a date into shipped.',
        ],
      },
      {
        id: 'success',
        heading: 'Define Success Before You Code',
        paragraphs: [
          'A side project without a definition of success will drift into whatever is fun to build that day. Before starting, I now write down what "done and successful" means: one real user, one week of use, or one deployable thing in the portfolio.',
          'That definition also licenses quitting. When a project hits its stated goal, it is allowed to be finished at 80% of what I imagined — because the imagined part was never the point.',
        ],
      },
      {
        id: 'flopped',
        heading: 'What the Flops Taught Me',
        paragraphs: [
          'My favorite dead project solved a problem I did not have. I built an elaborate analytics dashboard for a workflow I ran twice. It taught me the cheapest validation there is: before building, do the manual version yourself for a week and see if it still feels worth automating.',
          'That rule has saved me from three bad builds since, and turned into the automation audit process I now use for clients too.',
        ],
      },
    ],
    lessons: [
      'Finishing is a skill you build with external deadlines',
      'Define success before writing any code',
      'Run the manual version first — the cheapest validation',
      'Shipped at 80% beats imagined at 100%',
    ],
  },
  {
    slug: 'automations-for-real-businesses',
    title: 'Automations for Real Businesses: Use Cases That Actually Pay',
    excerpt:
      'Beyond the hype: four automation patterns I have seen deliver real, measurable hours back: lead qualification, invoice processing, content repurposing and reporting.',
    category: 'Product',
    date: 'Jan 3, 2025',
    readTime: '7 min read',
    featured: true,
    gradient: 'from-pine via-fir to-night',
    glyph: '<usecases/>',
    overview:
      'Most automation content shows impressive demos of useless workflows. This post covers the opposite: four unimpressive-looking patterns that consistently return real hours to real businesses, based on workflows I have built or audited.',
    whatYouLearn: [
      'The four automation patterns with the best payback',
      'How to estimate the hours saved before building',
      'Where businesses over-automate and regret it',
    ],
    body: [
      {
        id: 'patterns',
        heading: 'The Four Patterns That Pay',
        paragraphs: [
          'Across the businesses I have worked with, the same four patterns keep delivering: lead qualification (faster first response, better routing), invoice processing (structured data from unstructured documents), content repurposing (one long piece into platform-native posts), and recurring reporting (numbers assembled and sent on schedule).',
          'What they share: high frequency, low judgment, and a clear definition of "done correctly". That combination is where automation pays for itself within weeks.',
        ],
      },
      {
        id: 'estimate',
        heading: 'Estimate the Payback First',
        paragraphs: [
          'Before building, I time the manual process for a week and multiply: hours saved per week times four is the monthly return. A workflow that saves two hours a week is worth a weekend of building. A workflow that saves twenty minutes a month usually is not — unless it also prevents expensive errors.',
          'Error prevention counts double in money workflows. One missed invoice or mis-routed lead often costs more than a quarter of manual labor.',
        ],
      },
      {
        id: 'over-automation',
        heading: 'Where Businesses Over-Automate',
        paragraphs: [
          'The failure mode I see most: automating a process that should have been deleted. If nobody reads the report, automating it does not create value — it creates a maintenance liability.',
          'The second failure mode is removing every human checkpoint. The best workflows I have built keep one human decision point and automate everything around it. Judgment stays with people; transfer and retype go to the machine.',
        ],
      },
    ],
    lessons: [
      'High frequency + low judgment = automation that pays',
      'Time the manual process before you build',
      'Delete bad processes instead of automating them',
      'Keep one human checkpoint in money-touching workflows',
    ],
  },
  {
    slug: 'full-stack-developer-roadmap',
    title: 'My Full-Stack Developer Roadmap (2024–2027)',
    excerpt:
      'The plan I am following from second year through graduation: foundations, projects, AI specialization, and how I am turning coursework into shipped work.',
    category: 'Career',
    date: 'Nov 20, 2024',
    readTime: '10 min read',
    featured: true,
    gradient: 'from-night via-bronze to-brass',
    glyph: '<roadmap/>',
    overview:
      'A public roadmap keeps me honest. This is the plan I am following from NIT through graduation in 2027: the foundations I am drilling, the projects that anchor each phase, and how AI tooling changes what a full-stack developer should actually be good at.',
    whatYouLearn: [
      'How I sequence foundations versus projects',
      'Why AI skills are becoming table stakes for full-stack roles',
      'How coursework converts into portfolio work',
    ],
    body: [
      {
        id: 'phase-1',
        heading: 'Phase 1: Foundations That Do Not Expire (2024)',
        paragraphs: [
          'Languages and frameworks churn; fundamentals compound. This phase is about the things that survive every stack shift: data structures, HTTP and how the web actually works, SQL, and one frontend and one backend stack used deeply rather than five used shallowly.',
          'The anchor project for this phase was a full CRUD application deployed for real users — because deployment, environments and "it works on my machine" teach lessons no tutorial can.',
        ],
      },
      {
        id: 'phase-2',
        heading: 'Phase 2: AI as a Build Skill, Not a Buzzword (2025)',
        paragraphs: [
          '2025 is the AI year, and the focus is practical: retrieval, tool use, evaluation, and knowing when AI is the wrong answer. The goal is not to become an ML researcher — it is to become the full-stack developer who can ship grounded AI features without hallucinating their own roadmap.',
          'Projects anchor this phase too: the study hub, the knowledge agent, the automation workflows. Each one exercises a different slice — RAG, MCP tools, structured extraction — under real constraints.',
        ],
      },
      {
        id: 'phase-3',
        heading: 'Phase 3: Depth, Shipping and Roles (2026–2027)',
        paragraphs: [
          'The final phase turns skills into evidence: internships, freelance clients, and open-source contributions that show I can operate in real codebases. Depth in one specialization — AI applications and automation — backed by breadth across the stack.',
          'The portfolio itself is part of the plan: this site, its automation lab, its AI lab. Shipping the portfolio is shipping the proof.',
        ],
      },
    ],
    lessons: [
      'Foundations compound; frameworks churn',
      'Anchor every phase with one shipped project',
      'AI is a build skill — learn retrieval, tools and evals',
      'A public roadmap turns intention into evidence',
    ],
  },
]

/* --------------- Display-only category counts (computed, real) ------------ */

const countByCategory = blogPosts.reduce<Record<string, number>>((acc, post) => {
  acc[post.category] = (acc[post.category] ?? 0) + 1
  return acc
}, {})

export const blogCategories: { name: string; count: number }[] = Object.entries(
  countByCategory,
).map(([name, count]) => ({ name, count }))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}
