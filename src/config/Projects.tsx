import BullMQ from '@/components/technologies/BullMQ';
import ExpressJs from '@/components/technologies/ExpressJs';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import ReactIcon from '@/components/technologies/ReactIcon';
import Shadcn from '@/components/technologies/Shadcn';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import Docker from '@/components/technologies/Docker';
import { Project } from '@/types/project';
import Prisma from '@/components/technologies/Prisma';
import AWS from '@/components/technologies/AWS';
import Redis from '@/components/technologies/Redis';
import JWT from '@/components/technologies/JWT';
import RabbitMQ from '@/components/technologies/RabbitMQ';

export const projects: Project[] = [




  {
    // Zyvan — distributed systems backbone

    title: 'Zyvan',
    description:
      'Webhook infrastructure that makes event delivery reliable from durable ingestion and idempotent processing to retries, failure recovery, replay, observability, and secure outbound delivery.',
    image: '/project/zyvan/demo.png',
    link: 'https://www.zyvan.dev',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express', icon: <ExpressJs key="express" /> },
      { name: 'RabbitMQ', icon: <RabbitMQ key="rabbitmq" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'Prisma', icon: <Prisma key="prisma" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'AWS', icon: <AWS key="aws" /> },
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Shadcn UI', icon: <Shadcn key="shadcn" /> },
    ],
    github: 'https://github.com/sultanxdev/zyvan',
    live: 'https://www.zyvan.dev',
    details: true,
    projectDetailsPageSlug: '/projects/zyvan',
    isWorking: false,
    category: 'Webhook Infrastructure',
    year: '2026',
    challenge:
      'Durable ingestion, backoff retries, DLQ recovery & replay across Receive -> Persist -> Queue -> Deliver.',
  },
  {
    title: 'OrbitAI',
    description:
      'An India-first AI voice receptionist for real estate businesses, designed to handle inbound property enquiries, qualify buyers and renters, search property inventory, coordinate site visits, and hand off conversations to human teams through a reliable, multi-tenant voice AI architecture.',
    image: '/project/orbitai/demo.png',
    link: 'https://orbitai.sultanx.dev/',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express', icon: <ExpressJs key="express" /> },
      { name: 'LiveKit' },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'pgvector' },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'BullMQ', icon: <BullMQ key="bullmq" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Sarvam AI' },
      { name: 'OpenTelemetry' },
    ],
    github: 'https://github.com/sultanxdev/orbitai',
    live: 'https://orbitai.sultanx.dev/',
    details: true,
    projectDetailsPageSlug: '/projects/orbitai',
    isWorking: false,
    category: 'AI Voice Agents',
    year: '2026',
    challenge:
      'Designing a reliable real-time voice workflow across telephony, speech AI, property search, lead qualification, transactional site-visit booking, human handoff, and tenant-isolated infrastructure.',
  },

  // ─── LIVE PROJECTS ───────────────────────────────────────────────────
  // ✅ 1. Sendry — Second LIVE / running project
  {
    title: 'Sendry',
    description:
      'Event-driven API observability platform featuring asynchronous telemetry ingestion, RabbitMQ-powered processing, dead-letter queues, circuit breakers, idempotent event handling, dual-database analytics architecture, and real-time monitoring dashboards.',
    image: '/project/sendry/hero.svg',
    link: 'https://sendry.in',
    technologies: [
      { name: 'React', icon: <ReactIcon key="react" /> },
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'Express.js', icon: <ExpressJs key="express" /> },
      { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> },
      { name: 'RabbitMQ', icon: <RabbitMQ key="rabbitmq" /> },
      { name: 'JWT', icon: <JWT key="jwt" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    github: 'https://github.com/sultanxdev/sendry',
    live: 'https://sendry.in',
    details: true,
    projectDetailsPageSlug: '/projects/sendry',
    isWorking: true,
    category: 'API Observability',
    year: '2025',
    challenge:
      'Async SDK buffering via RabbitMQ with MongoDB raw logs & PostgreSQL pre-aggregated analytics.',
  },
];
// that means this in development phase..


