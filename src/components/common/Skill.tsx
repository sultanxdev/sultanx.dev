import { Link } from 'next-view-transitions';
import React from 'react';

interface SkillProps {
  name: string;
  href: string;
  children: React.ReactNode;
}

export default function Skill({ name, href, children }: SkillProps) {
  return (
    <Link
      href={href ?? ''}
      target="_blank"
      rel="noopener noreferrer"
      className="skill-inner-shadow inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-black/10 bg-black/[0.03] px-2 py-1 text-[11.5px] leading-none font-semibold whitespace-nowrap text-neutral-900 transition-colors hover:border-black/25 hover:bg-black/[0.06] sm:px-2.5 sm:text-xs dark:border-white/12 dark:bg-white/[0.06] dark:text-neutral-100 dark:hover:border-white/25 dark:hover:bg-white/[0.1]"
    >
      <span className="inline-flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-full">
        {children}
      </span>
      <span>{name}</span>
    </Link>
  );
}
