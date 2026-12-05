interface FeaturedExperiment {
  title: string
  tags: string[]
  description: string
  href: string
  gradient: string
  glyph: string
}

export const featuredExperiments: FeaturedExperiment[] = [
  {
    title: 'Agentic Research Assistant',
    tags: ['RAG'],
    description:
      'An agent that researches a topic end to end, searching sources, extracting findings with per-claim citations, and assembling a structured brief.',
    href: '/projects/agentic-research-assistant',
    gradient: 'from-brass via-bronze to-ink',
    glyph: '<research/>',
  },
  {
    title: 'Personal Knowledge Agent',
    tags: ['MCP', 'Knowledge'],
    description:
      'A personal AI agent connected to my notes, highlights and project docs through MCP, with grounded answers from my own knowledge base.',
    href: '/projects/personal-knowledge-agent',
    gradient: 'from-bronze via-brass to-night',
    glyph: '<agent/>',
  },
  {
    title: 'AI Coding Companion',
    tags: ['Tools', 'VS Code', 'Agents'],
    description:
      'An editor-integrated assistant experiment exploring tool use and agentic coding patterns; read the write-up on the blog.',
    href: '/blog/idea-to-prototype-ai-workflows',
    gradient: 'from-ink via-pine to-fir',
    glyph: '<companion/>',
  },
]
