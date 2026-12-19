// ─── Skills Configuration ─────────────────────────────────────────
// Single source of truth for the Skills section.
// Add, remove, or reorder skills or groups here — the sticky stack cards,
// jump navigation, counts, and responsive grid update automatically.

export interface Skill {
  /** Display name shown on the tile (matched against SkillIcon.tsx) */
  name: string;
  /** Fallback dot color if no icon is registered in SkillIcon.tsx */
  color: string;
  /** Optional short role label shown under the skill name */
  subtitle?: string;
}

export interface SkillGroup {
  /** Unique identifier used for React keys */
  id: string;
  /** Category title shown on the card header */
  label: string;
  /** Compact label used in the sticky jump navigation bar */
  shortLabel: string;
  /** One-line description of how you use this layer */
  description: string;
  /** Desktop grid column count (default: 4; mobile always uses 2) */
  columns?: 2 | 3 | 4;
  /** Singular/plural label for the count badge (default: tool / tools) */
  unit?: { singular: string; plural: string };
  /** List of skills under this category */
  skills: Skill[];
}

/** Highlighted core tools shown in the top Daily Stack strip */
export const dailyStack: string[] = [
  'TypeScript',
  'Next.js',
  'Node.js',
  'PostgreSQL',
  'Redis',
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    shortLabel: 'Frontend',
    description:
      'Interfaces, design systems, interactive motion & client state.',
    columns: 4,
    skills: [
      { name: 'React', color: '#61dafb' },
      { name: 'Next.js', color: '#888888' },
      { name: 'Tailwind CSS', color: '#06b6d4' },
      { name: 'Shadcn UI', color: '#0b0b0b' },
      { name: 'Framer Motion', color: '#22c55e' },
      { name: 'GSAP', color: '#0ae448' },
      { name: 'TanStack Query', color: '#ff4154' },
      { name: 'Zustand', color: '#764abc' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    shortLabel: 'Backend',
    description:
      'APIs, durable queues, idempotent workers, realtime & storage.',
    columns: 4,
    skills: [
      { name: 'Node.js', color: '#339933' },
      { name: 'Express', color: '#888888' },
      { name: 'Socket.IO', color: '#010101' },
      { name: 'Prisma', color: '#2d3748' },
      { name: 'PostgreSQL', color: '#4169e1' },
      { name: 'MongoDB', color: '#4db33d' },
      { name: 'Redis', color: '#dc382d' },
      { name: 'RabbitMQ', color: '#ff6600' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Agents',
    shortLabel: 'AI & Agents',
    description:
      'RAG retrieval pipelines, embeddings, tool calling & voice agents.',
    columns: 4,
    skills: [
      { name: 'OpenAI API', color: '#10a37f' },
      { name: 'Gemini API', color: '#4285f4' },
      { name: 'LangChain', color: '#10b981' },
      { name: 'RAG', color: '#8b5cf6' },
      { name: 'Embeddings', color: '#a855f7' },
      { name: 'pgvector', color: '#336791' },
      { name: 'Tool Calling', color: '#ec4899' },
      { name: 'Voice AI', color: '#14b8a6' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    shortLabel: 'Cloud',
    description:
      'Containerized deploys, CI/CD automation & edge infrastructure.',
    columns: 4,
    skills: [
      { name: 'Docker', color: '#2496ed' },
      { name: 'Git', color: '#f05032' },
      { name: 'GitHub Actions', color: '#2088ff' },
      { name: 'CI/CD', color: '#ff6b6b' },
      { name: 'AWS', color: '#ff9900' },
      { name: 'Cloudflare', color: '#f38020' },
      { name: 'Vercel', color: '#888888' },
      { name: 'Linux', color: '#fcc624' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    shortLabel: 'Languages',
    description:
      'Typed full-stack, scripting, systems & relational query languages.',
    columns: 3,
    unit: { singular: 'language', plural: 'languages' },
    skills: [
      { name: 'TypeScript', color: '#3178c6', subtitle: 'Primary' },
      { name: 'JavaScript', color: '#f7df1e', subtitle: 'ESNext' },
      { name: 'Python', color: '#3776ab', subtitle: 'AI / Scripts' },
      { name: 'SQL', color: '#336791', subtitle: 'PostgreSQL' },
      { name: 'C++', color: '#00599c', subtitle: 'DSA / Core' },
      { name: 'C', color: '#283593', subtitle: 'Systems' },
    ],
  },
];

/** Section heading config */
export const skillsHeading = {
  subHeading: 'Technical',
  heading: 'Skills & Stack',
  description: 'Scroll to stack through each engineering layer.',
};
