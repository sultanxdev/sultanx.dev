import { about } from './About';
import { heroConfig } from './Hero';

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
}

const rawSiteUrl = (process.env.NEXT_PUBLIC_URL || '')
  .trim()
  .replace(/\/$/, '');
const resolvedSiteUrl =
  !rawSiteUrl ||
  (process.env.NODE_ENV === 'production' &&
    /localhost|127\.0\.0\.1/i.test(rawSiteUrl))
    ? 'https://sultanx.dev'
    : rawSiteUrl;

export const seoKeywords = [
  // Personal Branding
  'Sultan Alam',
  'Shaikh Sultan',
  'Sultan Alam Developer',
  'Sultan Alam Engineer',
  'Sultan Alam Portfolio',
  'Sultan Alam Software Engineer',
  'sultanxdev',
  'sultanx.dev',

  // Professional Identity
  'Full Stack Engineer',
  'Full Stack Developer',
  'Software Engineer',
  'AI Engineer',
  'AI Software Engineer',
  'Backend Engineer',
  'Frontend Engineer',
  'Full Stack Developer India',
  'Software Engineer India',
  'AI Engineer India',
  'Backend Developer India',
  'Freelance Full Stack Developer India',

  // AI Engineering
  'AI Agent Developer',
  'AI Automation Developer',
  'AI Application Developer',
  'Custom AI Solutions Developer',
  'AI Integration Engineer',
  'RAG Application Developer',
  'Retrieval Augmented Generation',
  'LLM Application Developer',
  'LLM Engineer',
  'Voice AI Developer',
  'AI Voice Agent Development',
  'Conversational AI Developer',
  'Multi Agent Systems',
  'AI Workflow Automation',
  'Business Process Automation',

  // Frontend Development
  'React Developer',
  'Next.js Developer',
  'TypeScript Developer',
  'JavaScript Developer',
  'Frontend Developer India',
  'React.js Engineer',
  'Next.js Engineer',
  'Modern Web Application Development',

  // Backend Engineering
  'Node.js Developer',
  'Backend Development',
  'API Development',
  'REST API Developer',
  'PostgreSQL Developer',
  'Redis Developer',
  'Microservices Architecture',
  'Event Driven Architecture',
  'Distributed Systems Engineer',
  'System Design',
  'Scalable Backend Systems',
  'Webhook Infrastructure',
  'Real Time Systems',

  // Cloud & Infrastructure
  'Docker Developer',
  'AWS Developer',
  'Cloud Native Development',
  'Self Hosted AI Infrastructure',
  'CI CD Automation',
  'Software Infrastructure Engineer',

  // Products & Projects
  'Parsona',
  'Parsona AI',
  'Duriomind',
  'AI Communication Platform',
  'Business Automation Platform',
  'Webhook Reliability Platform',

  // Location-Based
  'Full Stack Developer Bhopal',
  'Software Engineer Bhopal',
  'AI Developer Madhya Pradesh',
  'Full Stack Developer Madhya Pradesh',
  'Software Developer India',
];

// Base site configuration
export const siteConfig = {
  name: heroConfig.name,
  title: 'Sultan Alam — Full-Stack Engineer | AI & Backend Systems',
  description:
    'I build reliable software products, AI-powered workflows, and scalable backend systems. Explore my work across distributed systems, AI agents, and modern web applications.',
  url: resolvedSiteUrl,
  ogImage: '/meta/twitter-card.png',
  author: {
    name: about.name,
    twitter: '@sultanxdev',
    github: 'sultanxdev',
    linkedin: 'sultanalam436',
    email: 'sultanalamdev@gmail.com',
  },
  keywords: seoKeywords,
};

export const pageMetadata: Record<string, PageMeta> = {
  // Home page (controls WhatsApp, X/Twitter, and LinkedIn preview title, description, and image)
  '/': {
    title: 'Sultan Alam — Full-Stack Engineer | AI & Backend Systems',
    description:
      'I build reliable software products, AI-powered workflows, and scalable backend systems. Explore my work across distributed systems, AI agents, and modern web applications.',
    keywords: seoKeywords,
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },

  // Contact page
  '/contact': {
    title: `Contact Sultan Alam — Full-Stack Engineer | AI & Backend Systems`,
    description:
      'Get in touch with Sultan Alam for full-time engineering roles, freelance software builds, AI workflows, and scalable backend systems.',
    keywords: [
      'Sultan Alam contact',
      'hire full stack developer',
      'hire React developer',
      'hire Next.js developer',
      'freelance developer India',
      'collaboration',
      'web development services',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },

  // Work Experience page
  '/work-experience': {
    title: `Sultan Alam — Work Experience | AI & Backend Systems`,
    description:
      "Explore Sultan Alam's work experience across AI-powered workflows, distributed backend systems, and modern full-stack web applications.",
    keywords: [
      'Sultan Alam work experience',
      'Full Stack Engineer experience',
      'React developer experience',
      'software engineer career',
      'web developer internship India',
      'Devplex AI',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },

  // Projects page
  '/projects': {
    title: `Sultan Alam — Projects | AI & Backend Systems`,
    description:
      "Explore Sultan Alam's projects across distributed systems, AI agents, and modern web applications — including Zyvan, Dermo, Sendry, and InterviewMate.",
    keywords: [
      'Sultan Alam projects',
      'full stack projects portfolio',
      'React Next.js projects',
      'Node.js projects',
      'Zyvan',
      'Dermo',
      'Sendry',
      'InterviewMate',
      'web app projects India',
      'software engineer portfolio',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },
  // Resume page
  '/resume': {
    title: `Sultan Alam — Resume & CV | AI & Backend Systems`,
    description:
      "View and download Sultan Alam's resume. Full-Stack Engineer specializing in reliable software products, AI-powered workflows, and scalable backend systems.",
    keywords: [
      'Sultan Alam resume',
      'Sultan Alam CV',
      'Full Stack Engineer resume',
      'React developer resume',
      'Next.js developer CV',
      'software engineer resume India',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },

  // Blog index page
  '/blog': {
    title: `Blog — Engineering Notes by Sultan Alam`,
    description:
      'Technical articles and architecture notes by Sultan Alam on Next.js, TypeScript, distributed backend systems, PostgreSQL, Redis, RabbitMQ, and AI agent engineering.',
    keywords: [
      'Sultan Alam blog',
      'full stack engineering blog',
      'AI engineering articles',
      'Next.js architecture',
      'distributed systems notes',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary_large_image',
  },

  // Journey page
  '/journey': {
    title: `Journey — Sultan Alam`,
    description:
      'Timeline of Sultan Alam’s software engineering journey, milestones, open-source builds, and AI systems work.',
    keywords: [
      'Sultan Alam journey',
      'software engineer timeline',
      'sultanxdev',
    ],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary',
  },

  // Certificates page
  '/journey/certificates': {
    title: `Certificates — Sultan Alam`,
    description:
      'Verified technical certifications and credentials earned by Sultan Alam in full-stack development, cloud, and AI.',
    keywords: ['Sultan Alam certificates', 'developer certifications'],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary',
  },

  // Gears page
  '/gears': {
    title: `Gears & Tools — Sultan Alam`,
    description:
      'Hardware, developer tools, browser extensions, and software stack used daily by Sultan Alam.',
    keywords: ['Sultan Alam gear', 'developer setup', 'software tools'],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary',
  },

  // Setup page
  '/setup': {
    title: `Dev Setup — Sultan Alam`,
    description:
      'Editor, terminal, and workstation configuration used by Sultan Alam for full-stack and AI engineering.',
    keywords: ['Sultan Alam setup', 'VS Code setup', 'developer workstation'],
    ogImage: '/meta/twitter-card.png',
    twitterCard: 'summary',
  },
};

// Helper function to get metadata for a specific page
export function getPageMetadata(pathname: string): PageMeta {
  return pageMetadata[pathname] || pageMetadata['/'];
}

// Helper function to generate complete metadata object for Next.js
export function generateMetadata(pathname: string) {
  const pageMeta = getPageMetadata(pathname);
  const ogImageUrl = new URL(
    pageMeta.ogImage || siteConfig.ogImage,
    siteConfig.url,
  ).toString();
  const pageUrl = new URL(pathname, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: `${siteConfig.name} Portfolio`,
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords?.join(', '),
    authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
    creator: siteConfig.author.name,
    publisher: siteConfig.author.name,
    category: 'technology',
    icons: {
      icon: [
        { url: '/icon.png', type: 'image/png', sizes: '96x96' },
        { url: '/assets/favicon.ico', sizes: '32x32' },
      ],
      shortcut: ['/assets/favicon.ico'],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      locale: 'en_US',
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          type: 'image/png',
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },
    twitter: {
      card: pageMeta.twitterCard || 'summary_large_image',
      title: pageMeta.title,
      description: pageMeta.description,
      site: siteConfig.author.twitter,
      creator: siteConfig.author.twitter,
      images: [
        {
          url: ogImageUrl,
          alt: pageMeta.title,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}
