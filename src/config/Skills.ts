// ─── Skills Configuration ─────────────────────────────────────────
// Single source of truth for the Skills section.
// Add, remove, or reorder layers, core skills, or toolkit items here —
// filter tabs, counts, icons, and layout update automatically.

export interface Skill {
  /** Display name shown on the tile (matched against SkillIcon.tsx) */
  name: string;
  /** Brand hex accent used for icon badge tint and hover glow */
  color: string;
  /** Short role label shown under the skill name */
  subtitle?: string;
}

export interface SkillGroup {
  /** Unique identifier used for filter tabs and React keys */
  id: string;
  /** Category title shown on the row header */
  label: string;
  /** Compact label used in the filter tab bar */
  shortLabel: string;
  /** Right-aligned focus hint shown on the row header */
  hint: string;
  /** Row index accent color */
  accent: string;
  /** Core skills under this category */
  skills: Skill[];
}

export const skillsHeading = {
  subHeading: 'Technical',
  heading: 'Skills',
  description:
    'Core technologies I use daily to design, ship, and scale production systems.',
  stackLabel: 'Daily tech stack',
  toolkitLabel: 'Also in my toolkit',
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'Frontend',
    hint: 'UI · State · Speed',
    accent: '#06b6d4',
    skills: [
      { name: 'TypeScript', color: '#3178c6', subtitle: 'Primary' },
      { name: 'Next.js', color: '#71717a', subtitle: 'App Router' },
      { name: 'React', color: '#06b6d4', subtitle: 'UI Library' },
      { name: 'Tailwind CSS', color: '#38bdf8', subtitle: 'Design System' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Backend',
    hint: 'APIs · Queues · Storage',
    accent: '#10b981',
    skills: [
      { name: 'Node.js', color: '#539e43', subtitle: 'Runtime' },
      { name: 'PostgreSQL', color: '#336791', subtitle: 'Primary DB' },
      { name: 'Redis', color: '#dc382d', subtitle: 'Cache · PubSub' },
      { name: 'RabbitMQ', color: '#ff6600', subtitle: 'Queues' },
    ],
  },
  {
    id: 'ai',
    label: 'AI systems',
    shortLabel: 'AI',
    hint: 'Agents · Voice · Retrieval',
    accent: '#8b5cf6',
    skills: [
      { name: 'OpenAI', color: '#10a37f', subtitle: 'LLM · Tools' },
      { name: 'Gemini', color: '#4285f4', subtitle: 'Multimodal' },
      { name: 'LiveKit', color: '#06b6d4', subtitle: 'Voice · WebRTC' },
      { name: 'RAG', color: '#8b5cf6', subtitle: 'pgvector' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    shortLabel: 'Cloud',
    hint: 'Containers · Edge · CI/CD',
    accent: '#f97316',
    skills: [
      { name: 'Docker', color: '#2496ed', subtitle: 'Containers' },
      { name: 'AWS', color: '#ff9900', subtitle: 'EC2 · S3 · RDS' },
      { name: 'Cloudflare', color: '#f38020', subtitle: 'Workers · Edge' },
      { name: 'GH Actions', color: '#2088ff', subtitle: 'CI/CD' },
    ],
  },
];

/** Secondary technologies shown in the open "Also in my toolkit" row */
export const alsoInToolkit: string[] = [
  'Express',
  'Socket.IO',
  'Prisma',
  'MongoDB',
  'pgvector',
  'LangChain',
  'Tool Calling',
  'Embeddings',
  'Shadcn UI',
  'Motion',
  'TanStack Query',
  'Zustand',
  'Python',
  'SQL',
  'Git',
  'Vercel',
  'Linux',
];
