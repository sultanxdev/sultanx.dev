import AWS from '@/components/technologies/AWS';
import Docker from '@/components/technologies/Docker';
import ExpressJs from '@/components/technologies/ExpressJs';
import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import Mongoose from '@/components/technologies/Mongoose';
import Motion from '@/components/technologies/Motion';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import RabbitMQ from '@/components/technologies/RabbitMQ';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import Render from '@/components/technologies/Render';
import Shadcn from '@/components/technologies/Shadcn';
import SocketIo from '@/components/technologies/SocketIo';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';
import React from 'react';

function GsapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="5" fill="#0AE448" fillOpacity="0.16" />
      <path
        d="M16.8 9.2a4.8 4.8 0 1 0 0 5.6V12h-4.2"
        stroke="#0AE448"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GithubActionsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="10.2"
        fill="#2088FF"
        fillOpacity="0.18"
        stroke="#2088FF"
        strokeWidth="1.7"
      />
      <path d="M9.8 8.3 16.2 12 9.8 15.7V8.3Z" fill="#2088FF" />
    </svg>
  );
}

function CicdIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FF6B6B" strokeWidth="2">
      <path
        d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 16h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AwsEc2Icon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="1.8">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="#FF9900" fillOpacity="0.16" />
      <path
        d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"
        strokeLinecap="round"
      />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#FF9900" />
    </svg>
  );
}

function AwsS3Icon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M5 6.5 6.8 18.5a2 2 0 0 0 2 1.7h6.4a2 2 0 0 0 2-1.7L19 6.5"
        fill="#FF9900"
        fillOpacity="0.2"
        stroke="#FF9900"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <ellipse
        cx="12"
        cy="6.5"
        rx="7"
        ry="2.5"
        fill="#FF9900"
        fillOpacity="0.35"
        stroke="#FF9900"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function AwsRdsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FF9900" strokeWidth="1.8">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.7" fill="#FF9900" fillOpacity="0.22" />
      <path d="M4.5 5.5v13c0 1.5 3.36 2.7 7.5 2.7s7.5-1.2 7.5-2.7v-13" />
      <path d="M4.5 12c0 1.5 3.36 2.7 7.5 2.7s7.5-1.2 7.5-2.7" />
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path
        fill="#3776AB"
        d="M63.4 8.2C35.8 8.2 37.5 20.1 37.5 20.1l.1 12.4h26.3v3.7H27.1S9.5 34.2 9.5 62c0 27.8 15.4 26.8 15.4 26.8h9.2V75.9s-.5-15.4 15.1-15.4h26s14.6.2 14.6-14.1V22.7S92.1 8.2 63.4 8.2ZM48.9 16.5c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7Z"
      />
      <path
        fill="#FFD43B"
        d="M64.6 119.8c27.6 0 25.9-11.9 25.9-11.9l-.1-12.4H64.1v-3.7h36.8s17.6 2 17.6-25.8c0-27.8-15.4-26.8-15.4-26.8h-9.2v12.9s.5 15.4-15.1 15.4h-26s-14.6-.2-14.6 14.1v23.7s-2.3 14.5 26.4 14.5Zm14.5-8.3c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7Z"
      />
    </svg>
  );
}

function CIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path
        fill="#00599C"
        d="M115.4 30.7 67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7L12.6 30.7c-1.7 1-2.9 3-2.9 5.1v56.4c0 2.1 1.2 4.1 2.9 5.1l48.3 27.8c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48.3-27.8c1.7-1 2.9-3 2.9-5.1V35.8c0-2.1-1.2-4.1-2.9-5.1Z"
      />
      <path
        fill="#fff"
        d="M64 98.7c-19.1 0-34.7-15.6-34.7-34.7S44.9 29.3 64 29.3c12.3 0 23.7 6.6 29.9 17.2l-15 8.7C75.7 50 70.1 46.7 64 46.7c-9.5 0-17.3 7.8-17.3 17.3S54.5 81.3 64 81.3c6.2 0 11.9-3.3 15-8.7l15 8.7c-6.2 10.7-17.7 17.4-30 17.4Z"
      />
    </svg>
  );
}

function CppIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path
        fill="#00599C"
        d="M115.4 30.7 67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7L12.6 30.7c-1.7 1-2.9 3-2.9 5.1v56.4c0 2.1 1.2 4.1 2.9 5.1l48.3 27.8c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48.3-27.8c1.7-1 2.9-3 2.9-5.1V35.8c0-2.1-1.2-4.1-2.9-5.1Z"
      />
      <path
        fill="#fff"
        d="M61 95.5c-17.4 0-31.5-14.1-31.5-31.5S43.6 32.5 61 32.5c11.2 0 21.6 6 27.2 15.6L74.5 56c-2.8-4.8-7.9-7.8-13.5-7.8-8.7 0-15.7 7-15.7 15.8s7 15.8 15.7 15.8c5.6 0 10.8-3 13.6-7.9l13.7 7.9c-5.7 9.7-16.1 15.7-27.3 15.7Z"
      />
      <path
        fill="#fff"
        d="M95 61h-4v-4h-4v4h-4v4h4v4h4v-4h4v-4Zm17 0h-4v-4h-4v4h-4v4h4v4h4v-4h4v-4Z"
      />
    </svg>
  );
}

function TanStackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" fill="#FF4154" fillOpacity="0.16" stroke="#FF4154" strokeWidth="1.7" />
      <path d="M8.5 15.5c0-3.2 2.2-5.5 5-5.5 1.6 0 2.6.8 3 1.8" stroke="#FF4154" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1.6" fill="#FFD43B" />
    </svg>
  );
}

function ZustandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="7.5" r="2.5" fill="#A78BFA" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="1.5" />
      <circle cx="16" cy="7.5" r="2.5" fill="#A78BFA" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="1.5" />
      <circle cx="12" cy="13.5" r="6" fill="#7C3AED" fillOpacity="0.22" stroke="#A78BFA" strokeWidth="1.7" />
      <circle cx="10.2" cy="12.6" r="0.9" fill="#A78BFA" />
      <circle cx="13.8" cy="12.6" r="0.9" fill="#A78BFA" />
      <path d="M10.5 15.6c.8.6 2.2.6 3 0" stroke="#A78BFA" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SqlIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.7">
      <ellipse cx="12" cy="5.5" rx="7" ry="2.6" fill="#38BDF8" fillOpacity="0.2" />
      <path d="M5 5.5v13c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-13" />
      <path d="M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </svg>
  );
}

function GitIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="3.5" transform="rotate(45 12 12)" fill="#F05032" fillOpacity="0.18" stroke="#F05032" strokeWidth="1.6" />
      <circle cx="10.5" cy="9" r="1.4" fill="#F05032" />
      <circle cx="10.5" cy="15" r="1.4" fill="#F05032" />
      <circle cx="14.5" cy="12" r="1.4" fill="#F05032" />
      <path d="M10.5 9v6M10.5 9l4 3" stroke="#F05032" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LinuxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="3" fill="#FCC624" fillOpacity="0.14" stroke="#FCC624" strokeWidth="1.6" />
      <path d="M7.5 10l3 2-3 2M12 15h4.5" stroke="#FCC624" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CloudflareIcon() {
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

function GeminiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient
          id="skillGeminiGrad"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        fill="url(#skillGeminiGrad)"
        d="M12 1C12 7.075 16.925 12 23 12C16.925 12 12 16.925 12 23C12 16.925 7.075 12 1 12C7.075 12 12 7.075 12 1Z"
      />
    </svg>
  );
}

function OpenAiIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-[#10a37f]"
      aria-hidden="true"
    >
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}

function LiveKitIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        fill="#06B6D4"
        fillOpacity="0.16"
        stroke="#06B6D4"
        strokeWidth="1.6"
      />
      <path
        d="M7.5 10v4M12 7v10M16.5 10v4"
        stroke="#06B6D4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LangChainIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" strokeWidth="1.8" strokeLinecap="round">
      <path d="M9.5 14.5l-2.1 2.1a3 3 0 0 1-4.2-4.2l2.6-2.6a3 3 0 0 1 4.2 0" />
      <path d="M14.5 9.5l2.1-2.1a3 3 0 0 1 4.2 4.2l-2.6 2.6a3 3 0 0 1-4.2 0" />
      <path d="M9 12h6" />
    </svg>
  );
}

function RagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8B5CF6"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4.5h6v6H4zM14 4.5h6v6h-6z" fill="#8B5CF6" fillOpacity="0.22" />
      <path d="M7 10.5v3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-3" />
      <circle cx="12" cy="18.8" r="2" fill="#A78BFA" />
    </svg>
  );
}

function EmbeddingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="6.5" cy="7.5" r="2" fill="#C084FC" />
      <circle cx="17.5" cy="6.5" r="2" fill="#8B5CF6" />
      <circle cx="12" cy="12.5" r="2.2" fill="#A78BFA" />
      <circle cx="7" cy="17.5" r="1.8" fill="#8B5CF6" />
      <circle cx="17.5" cy="17" r="2" fill="#C084FC" />
      <path d="M8.2 8.7 10.4 11M15.8 7.8 13.5 11M10.5 14l-2.3 2.3M13.7 14l2.4 2" stroke="#A78BFA" strokeWidth="1.3" />
    </svg>
  );
}

function PgvectorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="1.7">
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" fill="#3B82F6" fillOpacity="0.16" strokeLinejoin="round" />
      <path d="M12 12l7.5-4.2M12 12v8.5M12 12L4.5 7.8" />
    </svg>
  );
}

function VoiceAiIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#14B8A6"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
    </svg>
  );
}

function FunctionCallingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 5c-2 0-2.5 1.5-2.5 3.5v1.5c0 1-.8 2-1.8 2 1 0 1.8 1 1.8 2v1.5c0 2 .5 3.5 2.5 3.5" />
      <path d="M16 5c2 0 2.5 1.5 2.5 3.5v1.5c0 1 .8 2 1.8 2-1 0-1.8 1-1.8 2v1.5c0 2-.5 3.5-2.5 3.5" />
      <circle cx="12" cy="12" r="2" fill="#F472B6" />
    </svg>
  );
}

const SKILL_ICON_MAP: Record<string, () => React.ReactNode> = {
  React: () => <ReactIcon />,
  'Next.js': () => (
    <span className="inline-flex size-full rounded-full dark:ring-1 dark:ring-white/20">
      <NextJs />
    </span>
  ),
  'Tailwind CSS': () => <TailwindCss />,
  'Shadcn UI': () => <Shadcn />,
  'Framer Motion': () => <Motion />,
  GSAP: () => <GsapIcon />,
  'TanStack Query': () => <TanStackIcon />,
  Zustand: () => <ZustandIcon />,
  'Node.js': () => <NodeJs />,
  Express: () => <ExpressJs />,
  'Socket.IO': () => <SocketIo />,
  Prisma: () => (
    <span className="inline-flex size-full dark:brightness-200 dark:invert">
      <Prisma />
    </span>
  ),
  Mongoose: () => <Mongoose />,
  PostgreSQL: () => <PostgreSQL />,
  MongoDB: () => <MongoDB />,
  Redis: () => <Redis />,
  RabbitMQ: () => <RabbitMQ />,
  Docker: () => <Docker />,
  Git: () => <GitIcon />,
  'GitHub Actions': () => <GithubActionsIcon />,
  'GH Actions': () => <GithubActionsIcon />,
  'CI/CD': () => <CicdIcon />,
  Linux: () => <LinuxIcon />,
  'AWS EC2': () => <AwsEc2Icon />,
  'AWS S3': () => <AwsS3Icon />,
  'AWS RDS': () => <AwsRdsIcon />,
  AWS: () => <AWS />,
  Cloudflare: () => <CloudflareIcon />,
  Vercel: () => <Vercel />,
  Render: () => <Render />,
  TypeScript: () => <TypeScript />,
  JavaScript: () => <JavaScript />,
  Python: () => <PythonIcon />,
  SQL: () => <SqlIcon />,
  C: () => <CIcon />,
  'C++': () => <CppIcon />,
  'Google Gemini API': () => <GeminiIcon />,
  'Gemini API': () => <GeminiIcon />,
  Gemini: () => <GeminiIcon />,
  'OpenAI API': () => <OpenAiIcon />,
  OpenAI: () => <OpenAiIcon />,
  LiveKit: () => <LiveKitIcon />,
  LangChain: () => <LangChainIcon />,
  RAG: () => <RagIcon />,
  Embeddings: () => <EmbeddingsIcon />,
  pgvector: () => <PgvectorIcon />,
  'Function Calling': () => <FunctionCallingIcon />,
  'Tool Calling': () => <FunctionCallingIcon />,
  'Voice AI': () => <VoiceAiIcon />,
};

/** Renders the technology icon for a skill pill, falling back to its color dot. */
export default function SkillIcon({
  name,
  color,
}: {
  name: string;
  color: string;
}) {
  const renderIcon = SKILL_ICON_MAP[name];
  if (!renderIcon) {
    return (
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
    );
  }
  return (
    <span className="inline-flex size-full items-center justify-center [&>svg]:size-full">
      {renderIcon()}
    </span>
  );
}
