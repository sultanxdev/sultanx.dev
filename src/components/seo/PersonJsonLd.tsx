import { siteConfig } from '@/config/Meta';

/**
 * Unified Schema.org JSON-LD graph for SEO, Google Search, and GEO
 * (Generative Engine Optimization): WebSite + ProfilePage + Person + Projects.
 */
export default function PersonJsonLd() {
  const baseUrl = siteConfig.url;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: `${siteConfig.name} — Full-Stack & AI Engineer`,
        description: siteConfig.description,
        inLanguage: 'en-US',
        publisher: { '@id': `${baseUrl}/#person` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${baseUrl}/projects?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${baseUrl}/#profilepage`,
        url: baseUrl,
        name: `${siteConfig.name} Portfolio`,
        isPartOf: { '@id': `${baseUrl}/#website` },
        mainEntity: { '@id': `${baseUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${baseUrl}/#person`,
        name: siteConfig.author.name,
        alternateName: ['Shaikh Sultan', 'sultanxdev'],
        url: baseUrl,
        image: `${baseUrl}/assets/logo.png`,
        jobTitle: 'Co-Founder & Full-Stack AI Engineer',
        worksFor: {
          '@type': 'Organization',
          name: 'Parsona',
          url: 'https://parsona.live',
        },
        description: siteConfig.description,
        email: siteConfig.author.email,
        sameAs: [
          `https://github.com/${siteConfig.author.github}`,
          `https://www.linkedin.com/in/${siteConfig.author.linkedin}/`,
          `https://x.com/${siteConfig.author.twitter.replace('@', '')}`,
          'https://parsona.live',
        ],
        knowsAbout: [
          'TypeScript',
          'React',
          'Next.js',
          'Node.js',
          'PostgreSQL',
          'Prisma',
          'Redis',
          'RabbitMQ',
          'Docker',
          'AWS',
          'AI Agents',
          'Retrieval-Augmented Generation (RAG)',
          'Webhook Infrastructure',
          'Distributed Systems',
          'Full Stack Web Development',
        ],
        homeLocation: {
          '@type': 'Country',
          name: 'India',
        },
        nationality: {
          '@type': 'Country',
          name: 'India',
        },
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Full-Stack & AI Software Engineer',
          occupationLocation: {
            '@type': 'Country',
            name: 'India',
          },
          skills:
            'TypeScript, React, Next.js, Node.js, PostgreSQL, Redis, RabbitMQ, AWS, Docker, AI Agents, RAG',
        },
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Full-Stack Web Application Development',
              description:
                'End-to-end product engineering with Next.js, TypeScript, Node.js, and PostgreSQL.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI Agent & RAG Systems Engineering',
              description:
                'Production AI agents, WhatsApp/voice assistants, tool calling, and retrieval-augmented generation workflows.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Distributed Backend & Webhook Infrastructure',
              description:
                'Event-driven APIs, durable queues with RabbitMQ and Redis, observability, and cloud deployment on AWS and Cloudflare.',
            },
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/#projects`,
        name: 'Featured Software Engineering Projects by Sultan Alam',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Zyvan',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              url: 'https://www.zyvan.dev',
              description:
                'Webhook reliability infrastructure for durable ingestion, idempotent processing, retries, failure recovery, and event replay.',
              author: { '@id': `${baseUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Dermo',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://dermoai.in',
              description:
                'Managed AI employee for clinics handling WhatsApp patient enquiries with RAG, lead qualification, appointments, and human handoff.',
              author: { '@id': `${baseUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 3,
            item: {
              '@type': 'SoftwareApplication',
              name: 'Sendry',
              applicationCategory: 'DeveloperApplication',
              operatingSystem: 'Web',
              url: 'https://sendry.in',
              description:
                'Event-driven API observability platform featuring asynchronous RabbitMQ ingestion, dual-database analytics, and dead-letter queues.',
              author: { '@id': `${baseUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 4,
            item: {
              '@type': 'SoftwareApplication',
              name: 'InterviewMate',
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Web',
              url: 'https://interviewmate-xi.vercel.app/',
              description:
                'Voice-first AI mock interview platform delivering real-time conversational interviews and asynchronous Gemini evaluation.',
              author: { '@id': `${baseUrl}/#person` },
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
