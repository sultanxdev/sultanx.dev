// ─── About Configuration ──────────────────────────────────────────
// Single source of truth for the About section.
// Update text, portrait image, education, selected projects, principles,
// or building loop steps here without touching the component.

export interface AboutSelectedWorkItem {
  name: string;
  description: string;
  href: string;
  icon: 'layers' | 'network' | 'activity';
}

export const about = {
  eyebrow: 'About Me',
  heading: 'Behind the code',
  /** Dedicated portrait displayed ONLY in the About section */
  image: '/assets/about-portrait.jpg',
  status: 'Open to full-time roles · On-site / Remote / Relocation',
  name: 'Sultan Alam',
  role: 'Full-Stack Engineer · Backend & AI Systems',
  education: 'B.Tech in Computer Science · SISTec (RGPV) · 2022 – 2026',
  lead: 'I build full-stack software products with a focus on backend engineering, distributed systems, and AI-powered workflows.',
  description:
    'My work spans TypeScript applications, scalable APIs, event-driven architectures, and real-time AI systems. I care about clean system design, reliability, and building software that solves real-world problems.',
  selectedWork: {
    label: 'Selected Engineering Work',
    items: [
      {
        name: 'Zyvan',
        description: 'Webhook infrastructure · Reliability · Event processing',
        href: 'https://www.zyvan.dev',
        icon: 'layers',
      },
      {
        name: 'OrbitAI',
        description: 'AI voice receptionist · LiveKit · RAG & lead qualification',
        href: 'https://orbitai.sultanx.dev/',
        icon: 'network',
      },
    ] satisfies AboutSelectedWorkItem[],
  },
  philosophy: {
    eyebrow: 'Engineering Principles',
  },
  principles: [
    {
      number: '01',
      title: 'Own the full stack',
      description:
        'Data, APIs, queues, and UI shipped as one coherent product.',
    },
    {
      number: '02',
      title: 'Design for failure',
      description:
        'Retries, idempotency, edge cases, and clear observability by default.',
    },
    {
      number: '03',
      title: 'Ship with intent',
      description:
        'Maintainable architecture over unnecessary abstraction.',
    },
    {
      number: '04',
      title: 'Understand first',
      description:
        'Clarify user needs, constraints, and success metrics early.',
    },
    {
      number: '05',
      title: 'Build for change',
      description: 'Clear module boundaries that stay easy to evolve.',
    },
    {
      number: '06',
      title: 'Validate & iterate',
      description: 'Measure real behavior, learn fast, and refine continuously.',
    },
  ],
  buildingLoop: {
    label: 'Building loop',
    steps: ['Understand', 'Design', 'Build', 'Validate', 'Iterate'],
  },
};
