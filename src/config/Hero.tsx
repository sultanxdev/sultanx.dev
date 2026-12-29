/*
 * CUSTOMIZATION EXAMPLE
 *
 * Want to customize this portfolio for yourself? Here's how easy it is:
 *
 * 1. Update your personal info:
 *    name: "Your Name"
 *    title: "Your Professional Title"
 *    avatar: "/path/to/your/image.jpg"
 *
 * 2. Add your skills:
 *    skills: [
 *      { name: "Python", href: "https://python.org", component: "Python" }, // Note: You'd need to create Python component
 *      { name: "React", href: "https://react.dev", component: "ReactIcon" },
 *      { name: "Node.js", href: "https://nodejs.org", component: "NodeJs" },
 *    ]
 *
 * 3. Write your description using the template:
 *    template: "I'm a **passionate developer** who loves building apps with {skills:0} and {skills:1}. I specialize in **web development** and enjoy working with {skills:2}."
 *
 * 4. Update your social links:
 *    Just change the href values to your own social media profiles
 *
 * That's it! Your portfolio will automatically update with your information.
 */
import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';
import X from '@/components/svgs/X';
import AWS from '@/components/technologies/AWS';
import Cloudflare from '@/components/technologies/Cloudflare';
import Docker from '@/components/technologies/Docker';
import JavaScript from '@/components/technologies/JavaScript';
import LiveKit from '@/components/technologies/LiveKit';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import RabbitMQ from '@/components/technologies/RabbitMQ';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
// Technology Components
import TypeScript from '@/components/technologies/TypeScript';

// Component mapping for skills
export const skillComponents = {
  TypeScript: TypeScript,
  ReactIcon: ReactIcon,
  NextJs: NextJs,
  PostgreSQL: PostgreSQL,
  NodeJs: NodeJs,
  MongoDB: MongoDB,
  Prisma: Prisma,
  AWS: AWS,
  Cloudflare: Cloudflare,
  Docker: Docker,
  LiveKit: LiveKit,
  Redis: Redis,
  RabbitMQ: RabbitMQ,
  JavaScript: JavaScript,
};

export const heroConfig = {
  // Personal Information
  name: 'Sultan Alam',
  heading: "Hi I'm Sultan Alam",
  title: 'Full-Stack Engineer | AI & Backend Systems',
  availability: 'Available for full-time roles',
  status: 'Founding Engineer @ Parsona',
  avatar: '/assets/logo.png',
  bio: 'I build reliable software products, AI-powered workflows, and scalable backend systems. Explore my work across distributed systems, AI agents, and modern web applications.',

  // Core Technologies Configuration
  skills: [
    {
      name: 'TypeScript',
      href: 'https://www.typescriptlang.org/',
      component: 'TypeScript',
    },
    {
      name: 'Next.js',
      href: 'https://nextjs.org/',
      component: 'NextJs',
    },
    {
      name: 'Node.js',
      href: 'https://nodejs.org/',
      component: 'NodeJs',
    },
    {
      name: 'PostgreSQL',
      href: 'https://www.postgresql.org/',
      component: 'PostgreSQL',
    },
    
    {
      name: 'RabbitMQ',
      href: 'https://www.rabbitmq.com/',
      component: 'RabbitMQ',
    },
    {
      name: 'Redis',
      href: 'https://redis.io/',
      component: 'Redis',
    },
    {
      name: 'LiveKit / WebRTC',
      href: 'https://livekit.io/',
      component: 'LiveKit',
    },
    {
      name: 'Docker',
      href: 'https://www.docker.com/',
      component: 'Docker',
    },
    {
      name: 'AWS',
      href: 'https://aws.amazon.com/',
      component: 'AWS',
    },
    {
      name: 'Cloudflare',
      href: 'https://www.cloudflare.com/',
      component: 'Cloudflare',
    },
  ],

  // Description Configuration
  description: {
    template:
      'I build scalable web apps using {skills:0}, {skills:1}, {skills:2}, {skills:3} and {skills:4}. With a focus on clean architecture and polished <b>UI</b> design.',
  },

  // Buttons Configuration
  buttons: [
    {
      variant: 'outline',
      text: 'Resume / CV',
      href: '/resume',
      icon: 'CV',
    },
    {
      variant: 'default',
      text: 'Get in touch',
      href: '/contact',
      icon: 'Chat',
    },
  ],
};

// Social Links Configuration
export const socialLinks = [
  {
    name: 'X',
    href: 'https://x.com/sultanxdev',
    icon: <X />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sultanalam436/',
    icon: <LinkedIn />,
  },
  {
    name: 'Github',
    href: 'https://github.com/sultanxdev',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:sultanalamdev@gmail.com',
    icon: <Mail />,
  },
];
