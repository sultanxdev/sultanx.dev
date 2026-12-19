import BullMQ from '@/components/technologies/BullMQ';
import ExpressJs from '@/components/technologies/ExpressJs';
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
/*
  {
    title: 'Krono',
    description:
      'Durable distributed workflow execution engine in TypeScript with append-only PostgreSQL event sourcing, deterministic crash replay, gRPC worker leases, Apache Kafka partitioning, and Saga rollbacks.',
    image: '/project/krono/demo.png',
    link: 'https://github.com/sultanxdev/krono',
    github: 'https://github.com/sultanxdev/krono',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="ts" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'gRPC' },
      { name: 'Apache Kafka' },
      { name: 'PostgreSQL', icon: <PostgreSQL key="pg" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'Kubernetes' },
      { name: 'OpenTelemetry' },
      { name: 'Next.js', icon: <NextJs key="next" /> },
    ],
    details: true,
    projectDetailsPageSlug: '/projects/krono',
    isWorking: false,
    category: 'Distributed Systems',
    year: '2026',
    challenge:
      'Guaranteeing deterministic crash recovery and zero duplicate side-effect execution across mid-flight worker pod failures.',
  },
  {
    title: 'AegisMCP',
    description:
      'Permission-aware Model Context Protocol (MCP) security firewall and ephemeral Docker execution sandbox that protects repositories and databases from secret leaks, unauthorized writes, and prompt injection.',
    image: '/project/aegis-mcp/demo.png',
    link: 'https://github.com/sultanxdev/aegis-mcp',
    github: 'https://github.com/sultanxdev/aegis-mcp',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="ts" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'MCP SDK' },
      { name: 'Zod' },
      { name: 'Docker', icon: <Docker key="docker" /> },
      { name: 'PostgreSQL', icon: <PostgreSQL key="pg" /> },
      { name: 'Prisma', icon: <Prisma key="prisma" /> },
      { name: 'Next.js', icon: <NextJs key="next" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tw" /> },
    ],
    details: true,
    projectDetailsPageSlug: '/projects/aegis-mcp',
    isWorking: false,
    category: 'AI Security & Agents',
    year: '2026',
    challenge:
      'Enforcing strict RBAC tool boundaries, network-isolated container execution, and resumable Human-in-the-Loop approvals for autonomous coding agents.',
  },
  {
    title: 'Routex',
    description:
      'OpenAI-compatible TypeScript LLM gateway with pgvector semantic caching, multi-provider circuit-breaker fallbacks, Redis token budgets, and a GitHub Actions CI/CD prompt regression eval harness.',
    image: '/project/routex/demo.png',
    link: 'https://github.com/sultanxdev/routex',
    github: 'https://github.com/sultanxdev/routex',
    technologies: [
      { name: 'TypeScript', icon: <TypeScript key="ts" /> },
      { name: 'Node.js', icon: <NodeJs key="node" /> },
      { name: 'Hono' },
      { name: 'Vercel AI SDK' },
      { name: 'Zod' },
      { name: 'PostgreSQL', icon: <PostgreSQL key="pg" /> },
      { name: 'pgvector' },
      { name: 'Redis', icon: <Redis key="redis" /> },
      { name: 'Cloudflare Workers' },
      { name: 'OpenTelemetry' },
      { name: 'GitHub Actions' },
      { name: 'Next.js', icon: <NextJs key="next" /> },
    ],
    details: true,
    projectDetailsPageSlug: '/projects/routex',
    isWorking: false,
    category: 'AI Infrastructure',
    year: '2026',
    challenge:
      'Cutting redundant LLM spend and tail latency with semantic caching while automatically blocking prompt regressions in CI before merge.',
  },*/
];
// that means this in development phase..


