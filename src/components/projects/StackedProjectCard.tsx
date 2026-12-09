'use client';

import { type Project } from '@/types/project';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import ArrowRight from '../svgs/ArrowRight';
import Github from '../svgs/Github';
import Website from '../svgs/Website';

interface StackedProjectCardProps {
  project: Project;
  index: number;
  cardRef?: (el: HTMLElement | null) => void;
}

/**
 * Reusable project showcase card structured with:
 * A) Minimal numbered header,
 * B) Flush full-bleed preview stage (~60% height),
 * C) 75%/25% bottom info + action links split (View Details first).
 */
export function StackedProjectCard({
  project,
  index,
  cardRef,
}: StackedProjectCardProps) {
  const numberLabel = String(index + 1).padStart(2, '0');
  const liveUrl = project.live || project.link;

  return (
    <article
      ref={cardRef}
      data-project-card={index}
      className="flex w-full origin-top flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 text-foreground shadow-[0_12px_32px_-16px_rgba(0,0,0,0.14)] will-change-[transform,opacity] md:h-[min(550px,calc(100vh-8rem))] md:min-h-[440px] lg:h-[min(570px,calc(100vh-7.75rem))] lg:min-h-[460px] dark:border-white/12 dark:bg-[#111113] dark:shadow-[0_20px_48px_-18px_rgba(0,0,0,0.85)]"
    >
      {/* A. Project Header */}
      <header className="border-border flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-4 py-3.5 md:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="text-muted-foreground font-mono text-xs font-bold tracking-wider">
            {numberLabel}
          </span>
          <h3 className="text-foreground truncate text-[1.05rem] leading-tight font-bold tracking-tight md:text-[1.15rem]">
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

        {(project.category || project.year) && (
          <div className="text-muted-foreground flex items-center gap-1.5 font-mono text-[11.5px]">
            {project.category && <span>{project.category}</span>}
            {project.category && project.year && <span aria-hidden="true">/</span>}
            {project.year && <span>{project.year}</span>}
          </div>
        )}
      </header>

      {/* B. Project Thumbnail / Preview (Flush full-width like original card, ~60% height on md+) */}
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live preview`}
        className="group/thumb relative block aspect-video w-full flex-none overflow-hidden bg-zinc-100 md:aspect-auto md:min-h-0 md:flex-[1_1_60%] dark:bg-[#0b0b0d]"
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 767px) 100vw, 768px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/thumb:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/thumb:transform-none"
        />
      </a>

      {/* C. Bottom Information Area (75% Left Info / 25% Right Actions) */}
      <div className="border-border grid shrink-0 grid-cols-1 border-t sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        {/* Left column (~75%) */}
        <div className="sm:border-border flex min-w-0 flex-col gap-2 px-4 py-3.5 sm:border-r sm:px-5 sm:py-4">
          <p className="text-foreground text-[0.84rem] leading-relaxed sm:line-clamp-3">
            {project.description}
          </p>

          {project.challenge && (
            <p className="text-secondary text-[0.76rem] leading-snug sm:line-clamp-2">
              <span className="text-muted-foreground font-semibold">
                Architecture:
              </span>{' '}
              {project.challenge}
            </p>
          )}

          <div
            aria-label="Technology stack"
            className="mt-1 flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <span
                key={tech.name}
                className="border-border text-muted-foreground inline-flex items-center gap-1 rounded-[5px] border bg-black/[0.025] px-1.5 py-0.5 text-[10.5px] font-medium whitespace-nowrap dark:bg-white/[0.04] dark:text-zinc-300"
              >
                <span className="inline-flex size-3 shrink-0 items-center justify-center [&>svg]:size-full">
                  {tech.icon}
                </span>
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right column (~25%) — View Details at top */}
        <div className="border-border flex flex-wrap items-center gap-2 border-t px-4 py-3.5 sm:flex-col sm:flex-nowrap sm:items-stretch sm:justify-center sm:gap-1.5 sm:border-t-0 sm:px-4 sm:py-3.5">
          {project.details && (
            <Link
              href={project.projectDetailsPageSlug}
              className="bg-foreground text-background border-foreground inline-flex min-h-11 items-center justify-between gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90 sm:min-h-8 sm:px-2.5 sm:py-1"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span className="inline-flex size-3.5 shrink-0 [&>svg]:size-full">
                  <ArrowRight />
                </span>
                <span>View Details</span>
              </span>
            </Link>
          )}

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-border text-foreground hover:bg-accent inline-flex min-h-11 items-center justify-between gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-8 sm:px-2.5 sm:py-1"
          >
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <span className="inline-flex size-3.5 shrink-0 [&>svg]:size-full">
                <Website />
              </span>
              <span>Live Demo</span>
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
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border text-foreground hover:bg-accent inline-flex min-h-11 items-center justify-between gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-8 sm:px-2.5 sm:py-1"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span className="inline-flex size-3.5 shrink-0 [&>svg]:size-full">
                  <Github />
                </span>
                <span>GitHub Repo</span>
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
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
