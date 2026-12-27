'use client';

import { type AboutSelectedWorkItem, about } from '@/config/About';
import { socialLinks } from '@/config/Hero';
import { cn } from '@/lib/utils';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import Container from '../common/Container';
import PastelHoverSurface from '../common/PastelHoverSurface';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

function WorkBubbleRow({ item }: { item: AboutSelectedWorkItem }) {
  return (
    <PastelHoverSurface
      as="a"
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="border-border flex items-center justify-between gap-3.5 border-b px-2.5 py-3.5 dark:border-white/[0.08]"
    >
      <div className="relative z-10 flex min-w-0 items-center gap-3.5">
        <span className="flex size-6 shrink-0 items-center justify-center text-zinc-900 transition-colors duration-300 group-hover/pastel:text-zinc-950 dark:text-zinc-100 dark:group-hover/pastel:text-zinc-950">
          <WorkIcon type={item.icon} />
        </span>
        <div className="min-w-0">
          <p className="text-foreground text-sm leading-tight font-bold tracking-[-0.01em] transition-colors duration-300 group-hover/pastel:text-zinc-950">
            {item.name}
          </p>
          <p className="text-muted-foreground mt-0.5 text-[11.5px] leading-snug transition-colors duration-300 group-hover/pastel:text-zinc-800">
            {item.description}
          </p>
        </div>
      </div>
      <ArrowUpRight
        aria-hidden="true"
        className="text-muted-foreground relative z-10 size-4 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pastel:translate-x-1 group-hover/pastel:-translate-y-1 group-hover/pastel:text-zinc-950 motion-reduce:group-hover/pastel:translate-x-0 motion-reduce:group-hover/pastel:translate-y-0"
      />
    </PastelHoverSurface>
  );
}

function WorkIcon({ type }: { type: AboutSelectedWorkItem['icon'] }) {
  if (type === 'network') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[22px]"
      >
        <circle cx="12" cy="5.5" r="2.2" />
        <circle cx="5.5" cy="17.5" r="2.2" />
        <circle cx="18.5" cy="17.5" r="2.2" />
        <path d="M10.7 7.3 6.8 15.6M13.3 7.3l3.9 8.3M7.7 17.5h8.6" />
      </svg>
    );
  }

  if (type === 'activity') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[22px]"
      >
        <path d="M4 20v-4M9 20v-8M14 20V8M19 20V4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[22px]"
    >
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  const revealTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  const workItems = about.selectedWork.items;
  const workCountLabel = `${String(workItems.length).padStart(2, '0')} ${
    workItems.length === 1 ? 'PROJECT' : 'PROJECTS'
  }`;

  return (
    <Container id="about" className="mt-10 scroll-mt-24 sm:mt-14">
      {/* Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
      >
        <p className="text-muted-foreground flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="bg-muted-foreground/50 inline-block h-px w-3.5"
          />
          {about.eyebrow}
        </p>
        <h2 className="text-foreground mt-1.5 text-2xl font-bold tracking-tight sm:text-[1.75rem]">
          {about.heading}
          <span className="text-emerald-500">.</span>
        </h2>
      </motion.div>

      {/* Main Two-Column Open Layout */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={revealTransition}
        className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-[296px_minmax(0,1fr)] sm:items-start sm:gap-9"
      >
        {/* Left Column — Full-Color Static Portrait & Open Social Row */}
        <div className="flex max-w-[340px] flex-col gap-3.5 sm:max-w-none">
          <div className="border-border relative aspect-[3/4] w-full overflow-hidden rounded-[10px] border bg-zinc-950 dark:border-white/12">
            <Image
              src={about.image}
              alt={about.name}
              fill
              sizes="(max-width: 639px) 340px, 296px"
              className="object-cover object-top grayscale contrast-[1.08]"
            />
          </div>

          <nav
            aria-label="Social links"
            className="grid grid-cols-4 items-center py-0.5"
          >
            {socialLinks.map((link, idx) => {
              const isMail = link.href.startsWith('mailto:');
              return (
                <Tooltip key={link.name} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Link
                      href={link.href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      aria-label={link.name}
                      className={cn(
                        'text-muted-foreground hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400',
                        'relative inline-flex h-[38px] items-center justify-center transition-colors',
                        idx > 0 &&
                          'before:bg-border dark:before:bg-white/15 before:absolute before:top-[9px] before:bottom-[9px] before:left-0 before:w-px',
                      )}
                    >
                      <span className="inline-flex size-[18px] items-center justify-center [&>svg]:size-full">
                        {link.icon}
                      </span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{link.name}</TooltipContent>
                </Tooltip>
              );
            })}
          </nav>
        </div>

        {/* Right Column — Identity, Bio & Selected Engineering Work */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-2.5 inline-flex flex-wrap items-center gap-2 text-xs leading-snug font-semibold text-emerald-600 dark:text-emerald-400">
            <span
              aria-hidden="true"
              className="size-[7px] shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)]"
            />
            <span>{about.status}</span>
          </div>

          <h3 className="text-foreground text-[32px] leading-[1.06] font-extrabold tracking-[-0.03em]">
            {about.name}
            <span className="text-emerald-500">.</span>
          </h3>
          <p className="text-muted-foreground mt-1.5 text-[13.5px] leading-snug font-medium">
            {about.role}
          </p>
          <p className="text-muted-foreground mt-2 flex flex-wrap items-center gap-1.5 text-xs leading-snug">
            <GraduationCap
              className="text-muted-foreground/80 size-[15px] shrink-0"
              aria-hidden="true"
            />
            <span>{about.education}</span>
          </p>

          <p className="text-foreground mt-5 text-[15px] leading-[1.48] font-bold tracking-[-0.015em]">
            {about.lead}
          </p>
          <p className="text-muted-foreground mt-2.5 text-[13px] leading-[1.62]">
            {about.description}
          </p>

          {/* Selected Engineering Work */}
          {workItems.length > 0 && (
            <div className="mt-6.5">
              <div className="border-border flex items-center justify-between gap-3 border-b pb-2.5 dark:border-white/[0.08]">
                <span className="text-foreground font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
                  {about.selectedWork.label}
                </span>
                <span className="text-muted-foreground font-mono text-[10px] font-semibold tracking-[0.08em]">
                  {workCountLabel}
                </span>
              </div>

              {workItems.map((item) => (
                <WorkBubbleRow key={item.name} item={item} />
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Open Engineering Principles Grid */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={revealTransition}
        className="border-border mt-10 border-t pt-6 dark:border-white/[0.08]"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-foreground font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
            {about.philosophy.eyebrow}
          </span>
          <div
            aria-label={about.buildingLoop.label}
            className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-[11.5px] font-medium"
          >
            {about.buildingLoop.steps.map((step, idx) => (
              <React.Fragment key={step}>
                {idx > 0 && (
                  <span aria-hidden="true" className="font-bold text-emerald-500">
                    &rarr;
                  </span>
                )}
                <span>{step}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-5">
          {about.principles.map((item) => (
            <PastelHoverSurface
              key={item.number}
              as="article"
              className="border-border rounded-xl border-b px-3 py-3.5 sm:[&:nth-child(n+4)]:border-b-0 dark:border-white/[0.08]"
            >
              <div className="relative z-10">
                <span className="font-mono text-[10.5px] font-bold text-zinc-900 tabular-nums transition-colors duration-300 group-hover/pastel:text-zinc-950 dark:text-zinc-100">
                  {item.number}
                </span>
                <h3 className="text-foreground mt-1.5 mb-1 text-[13.5px] font-bold tracking-[-0.01em] transition-colors duration-300 group-hover/pastel:text-zinc-950">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-[1.55] transition-colors duration-300 group-hover/pastel:text-zinc-800">
                  {item.description}
                </p>
              </div>
            </PastelHoverSurface>
          ))}
        </div>
      </motion.div>
    </Container>
  );
}
