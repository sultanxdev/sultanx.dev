import AWS from '@/components/technologies/AWS';
import Docker from '@/components/technologies/Docker';
import LiveKit from '@/components/technologies/LiveKit';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import RabbitMQ from '@/components/technologies/RabbitMQ';
import Redis from '@/components/technologies/Redis';
import TypeScript from '@/components/technologies/TypeScript';

function AiAgentsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3Z" fill="#8B5CF6" fillOpacity="0.2" />
      <circle cx="18.5" cy="18.5" r="2.2" fill="#A78BFA" />
    </svg>
  );
}

function RagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h6v6H4zM14 5h6v6h-6z" fill="#8B5CF6" fillOpacity="0.18" />
      <path d="M7 11v3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-3" />
      <circle cx="12" cy="18.5" r="1.8" fill="#A78BFA" />
    </svg>
  );
}

function ToolCallingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 5c-2 0-2.5 1.5-2.5 3.5V10c0 1-.8 2-1.8 2 1 0 1.8 1 1.8 2v1.5c0 2 .5 3.5 2.5 3.5" />
      <path d="M16 5c2 0 2.5 1.5 2.5 3.5V10c0 1 .8 2 1.8 2-1 0-1.8 1-1.8 2v1.5c0 2-.5 3.5-2.5 3.5" />
      <circle cx="12" cy="12" r="2" fill="#EC4899" />
    </svg>
  );
}

function CloudflareWorkersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.51 16.82l.23-.8c.26-.88.17-1.7-.24-2.31-.38-.56-1.01-.88-1.77-.91l-8.1-.11a.14.14 0 0 1-.12-.07.18.18 0 0 1-.02-.15.22.22 0 0 1 .18-.15l8.18-.11c.97-.04 2.02-.83 2.38-1.8l.47-1.22a.41.41 0 0 0 .02-.22A5.36 5.36 0 0 0 7.5 8.12a2.41 2.41 0 0 0-1.69-.46 2.46 2.46 0 0 0-2.16 2.86c.02.16.05.32.1.47A3.47 3.47 0 0 0 .5 14.45c0 .18.01.36.04.53a.17.17 0 0 0 .17.14h15.62c.09 0 .17-.06.2-.15l-.02-.15z"
        fill="#F38020"
      />
      <path
        d="M19.34 10.67c-.08 0-.16 0-.24.01a.12.12 0 0 0-.1.09l-.32 1.1c-.26.88-.17 1.7.24 2.31.38.56 1.01.88 1.77.91l1.54.09c.07 0 .13.03.16.08a.18.18 0 0 1 .02.15.22.22 0 0 1-.18.15l-1.6.09c-.97.04-2.02.83-2.38 1.8l-.12.3a.12.12 0 0 0 .11.16h5.49a.14.14 0 0 0 .14-.11 4.16 4.16 0 0 0-4.53-7.13z"
        fill="#FAAE40"
      />
    </svg>
  );
}

export interface Technology {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  imageDark?: string;
  description: string[];
  startDate: string;
  endDate: string;
  website: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  isCurrent: boolean;
  isBlur?: boolean;
}

const parsonaTechnologies: Technology[] = [
  {
    name: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
    icon: <TypeScript />,
  },
  {
    name: 'Next.js',
    href: 'https://nextjs.org/',
    icon: <NextJs />,
  },
  {
    name: 'Node.js',
    href: 'https://nodejs.org/',
    icon: <NodeJs />,
  },
  {
    name: 'PostgreSQL',
    href: 'https://www.postgresql.org/',
    icon: <PostgreSQL />,
  },
  {
    name: 'RabbitMQ',
    href: 'https://www.rabbitmq.com/',
    icon: <RabbitMQ />,
  },
  {
    name: 'Redis',
    href: 'https://redis.io/',
    icon: <Redis />,
  },
  {
    name: 'LiveKit',
    href: 'https://livekit.io/',
    icon: <LiveKit />,
  },
  {
    name: 'AI Agents',
    href: 'https://parsona.live',
    icon: <AiAgentsIcon />,
  },
  {
    name: 'RAG',
    href: 'https://parsona.live',
    icon: <RagIcon />,
  },
  {
    name: 'Tool Calling',
    href: 'https://parsona.live',
    icon: <ToolCallingIcon />,
  },
  {
    name: 'Docker',
    href: 'https://www.docker.com/',
    icon: <Docker />,
  },
  {
    name: 'AWS',
    href: 'https://aws.amazon.com/',
    icon: <AWS />,
  },
  {
    name: 'Cloudflare',
    href: 'https://workers.cloudflare.com/',
    icon: <CloudflareWorkersIcon />,
  },
];

export const experiences: Experience[] = [
  {
    isCurrent: true,
    company: 'Parsona',
    position: 'Founding Engineer',
    location: 'Remote, India',
    image: '/company/parsona-logo-light.png',
    imageDark: '/company/parsona-logo-dark.png',
    description: [
      'Building an AI-native customer communication platform unifying messaging, voice, shared customer context, and automated workflows in one workspace.',
      'Building the *unified multi-channel team inbox* in Next.js & TypeScript with real-time conversation sync and seamless AI-to-human handoff.',
      'Architecting *AI agent orchestration & context pipelines* so agents retrieve verified customer and business state, qualify leads, and execute structured actions.',
      'Engineering *asynchronous channel & webhook ingestion* with Node.js, message queues, retries, and idempotent workers to process inbound messaging and voice events reliably.',
      'Designing the *PostgreSQL data layer* for cross-channel threads, lead qualification pipelines, workspace permissions, and activity logs.',
      'Integrating messaging, voice, and external APIs with strict transactional state control between backend services and the live frontend workspace.',
    ],
    startDate: 'March 2026',
    endDate: 'Present',
    website: 'https://parsona.live',
    technologies: parsonaTechnologies,
  },
];
