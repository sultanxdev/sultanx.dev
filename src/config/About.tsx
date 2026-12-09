import Bun from '@/components/technologies/Bun';
import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import TypeScript from '@/components/technologies/TypeScript';

export const mySkills = [
  <ReactIcon key="react" />,
  <Bun key="bun" />,
  <JavaScript key="javascript" />,
  <TypeScript key="typescript" />,
  <MongoDB key="mongodb" />,
  <NextJs key="nextjs" />,
  <NodeJs key="nodejs" />,
  <PostgreSQL key="postgresql" />,
  <Prisma key="prisma" />,
];

export const aboutSkills = [
  { name: 'React', icon: <ReactIcon /> },
  { name: 'Next.js', icon: <NextJs /> },
  { name: 'TypeScript', icon: <TypeScript /> },
  { name: 'JavaScript', icon: <JavaScript /> },
  { name: 'Node.js', icon: <NodeJs /> },
  { name: 'PostgreSQL', icon: <PostgreSQL /> },
  { name: 'MongoDB', icon: <MongoDB /> },
  { name: 'Prisma', icon: <Prisma /> },
];

export const about = {
  eyebrow: 'About Me',
  heading: 'Behind the code.',
  name: 'Sultan Alam',
  role: 'Full-Stack & AI Engineer',
  company: 'Co-Founder, Parsona',
  location: 'India · Remote-friendly',
  parsona: {
    label: 'Currently building · Parsona',
    role: 'Co-Founder & Full-Stack Engineer',
    description:
      'An AI layer for customer conversations and business workflows.',
    logo: '/company/parsona.png',
    websiteLabel: 'parsona.live',
    websiteHref: 'https://parsona.live',
  },
  websiteLabel: 'parsona.live',
  websiteHref: 'https://parsona.live',
  description:
    'I build software end to end—from backend architecture and AI integrations to polished product interfaces. I care about systems that stay useful, understandable, and reliable in real-world use.',
  philosophy: {
    eyebrow: 'My Engineering Principles',
    heading: 'How I Approach Engineering',
    description:
      'The principles behind the way I design, build, and ship software.',
  },
  principles: [
    {
      number: '01',
      title: 'Own the full stack',
      description:
        'Connect data, APIs, and interfaces into one coherent product.',
    },
    {
      number: '02',
      title: 'Design for failure',
      description:
        'Plan for retries, edge cases, idempotency, and observable behavior.',
    },
    {
      number: '03',
      title: 'Ship with intent',
      description:
        'Choose maintainable solutions over unnecessary complexity.',
    },
    {
      number: '04',
      title: 'Understand first',
      description:
        'Clarify user needs, constraints, and success criteria.',
    },
    {
      number: '05',
      title: 'Build for change',
      description: 'Keep boundaries clear and code easy to revisit.',
    },
    {
      number: '06',
      title: 'Validate & iterate',
      description: 'Test behavior, learn from feedback, and improve.',
    },
  ],
  buildingLoop: {
    label: 'My Building Loop',
    steps: ['Understand', 'Design', 'Build', 'Validate', 'Iterate'],
  },
};
