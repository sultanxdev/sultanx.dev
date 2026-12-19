'use client';

import { type Project } from '@/types/project';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import BubbleButton from '../common/BubbleButton';
import ArrowRight from '../svgs/ArrowRight';
import Github from '../svgs/Github';
import Website from '../svgs/Website';

interface StackedProjectCardProps {
  project: Project;
  index: number;
  cardRef?: (el: HTMLElement | null) => void;
}

/**
 * Reusable project showcase card with:
 * A) Flush full-bleed preview stage at the top,
 * B) 75%/25% bottom info (numbered title + status + description + stack) and action links.
 */
export function StackedProjectCard({
  project,
  index,
  cardRef,
}: StackedProjectCardProps) {
  const numberLabel = String(index + 1).padStart(2, '0');
  const liveUrl = project.live;
  const thumbnailContent = (
    <Image
      src={project.image}
      alt={`${project.title} preview`}
      fill
      sizes="(max-width: 767px) 100vw, 768px"
      className="object-cover object-top transition-transform duration-500 ease-out group-hover/thumb:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/thumb:transform-none"
    />
  );

  return (
    <article
      ref={cardRef}
      data-project-card={index}
      className="flex w-full origin-top flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 text-foreground shadow-[0_12px_32px_-16px_rgba(0,0,0,0.14)] will-change-[transform,opacity] md:h-[min(540px,calc(100vh-8rem))] md:min-h-[430px] lg:h-[min(560px,calc(100vh-7.75rem))] lg:min-h-[450px] dark:border-white/12 dark:bg-[#111113] dark:shadow-[0_20px_48px_-18px_rgba(0,0,0,0.85)]"
    >
      {/* A. Project Thumbnail / Preview (Flush full-width at top) */}
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live preview`}
          className="group/thumb relative block aspect-video w-full flex-none overflow-hidden bg-zinc-100 md:aspect-auto md:min-h-0 md:flex-[1_1_62%] dark:bg-[#0b0b0d]"
        >
          {thumbnailContent}
        </a>
      ) : (
        <Link
          href={project.projectDetailsPageSlug}
          aria-label={`View ${project.title} details`}
          className="group/thumb relative block aspect-video w-full flex-none overflow-hidden bg-zinc-100 md:aspect-auto md:min-h-0 md:flex-[1_1_62%] dark:bg-[#0b0b0d]"
        >
          {thumbnailContent}
        </Link>
      )}

      {/* B. Bottom Information Area (75% Left Info / 25% Right Actions) */}
      <div className="border-border grid shrink-0 grid-cols-1 border-t sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        {/* Left column (~75%) — Title + Status + Description + Technology Stack */}
        <div className="sm:border-border flex min-w-0 flex-col gap-2 px-4 py-3.5 sm:border-r sm:px-5 sm:py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground font-mono text-xs font-bold tracking-wider">
              {numberLabel}
            </span>
            <h3 className="text-foreground truncate text-base leading-tight font-bold tracking-tight md:text-lg">
              {project.title}
            </h3>
            <span className="border-border text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium">
              <span
                className={`size-1.5 rounded-full ${
                  project.isWorking ? 'bg-green-500' : 'bg-amber-500'
                }`}
                aria-hidden="true"
              />
              {project.isWorking ? 'Live' : 'In Progress'}
            </span>
          </div>

          <p className="text-foreground text-[0.84rem] leading-relaxed sm:line-clamp-3">
            {project.description}
          </p>

          <div className="mt-1 flex flex-col gap-1.5">
            <span className="text-muted-foreground flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase">
              <span
                aria-hidden="true"
                className="bg-muted-foreground/50 inline-block h-px w-2.5"
              />
              Technology
            </span>
            <div
              aria-label="Technology stack"
              className="flex flex-wrap gap-1.5"
            >
              {project.technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="border-border text-muted-foreground inline-flex items-center gap-1 rounded-[5px] border bg-black/[0.025] px-1.5 py-0.5 text-[10.5px] font-medium whitespace-nowrap dark:bg-white/[0.04] dark:text-zinc-300"
                >
                  {tech.icon && (
                    <span className="inline-flex size-3 shrink-0 items-center justify-center [&>svg]:size-full">
                      {tech.icon}
                    </span>
                  )}
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column (~25%) — Action buttons with BubbleButton hover */}
        <div className="border-border flex flex-wrap gap-1.5 border-t px-3 py-3 sm:flex-col sm:items-stretch sm:justify-center sm:border-t-0 sm:px-4 sm:py-3.5">
          {project.details && (
            <BubbleButton
              href={project.projectDetailsPageSlug}
              variant="primary"
              className="min-h-9 flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium sm:min-h-8 sm:w-full sm:flex-none sm:px-2.5 sm:py-1 sm:text-xs"
            >
              <span className="inline-flex min-w-0 items-center gap-1 sm:w-full sm:justify-start sm:gap-1.5">
                <span className="inline-flex size-3 shrink-0 sm:size-3.5 [&>svg]:size-full">
                  <ArrowRight />
                </span>
                <span className="truncate">View Details</span>
              </span>
            </BubbleButton>
          )}

          {liveUrl && (
            <BubbleButton
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="min-h-9 flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium sm:min-h-8 sm:w-full sm:flex-none sm:px-2.5 sm:py-1 sm:text-xs"
            >
              <span className="inline-flex w-full min-w-0 items-center justify-center gap-1 sm:justify-between sm:gap-1.5">
                <span className="inline-flex min-w-0 items-center gap-1 sm:gap-1.5">
                  <span className="inline-flex size-3 shrink-0 sm:size-3.5 [&>svg]:size-full">
                    <Website />
                  </span>
                  <span className="truncate">Live Demo</span>
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="hidden shrink-0 sm:inline-block"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </BubbleButton>
          )}

          {project.github && (
            <BubbleButton
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="min-h-9 flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium sm:min-h-8 sm:w-full sm:flex-none sm:px-2.5 sm:py-1 sm:text-xs"
            >
              <span className="inline-flex w-full min-w-0 items-center justify-center gap-1 sm:justify-between sm:gap-1.5">
                <span className="inline-flex min-w-0 items-center gap-1 sm:gap-1.5">
                  <span className="inline-flex size-3 shrink-0 sm:size-3.5 [&>svg]:size-full">
                    <Github />
                  </span>
                  <span className="truncate">GitHub</span>
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="hidden shrink-0 sm:inline-block"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </BubbleButton>
          )}
        </div>
      </div>
    </article>
  );
}
