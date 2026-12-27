'use client';

import { alsoInToolkit, skillGroups, skillsHeading } from '@/config/Skills';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'motion/react';
import React, { useState } from 'react';

import Container from '../common/Container';
import PastelHoverSurface from '../common/PastelHoverSurface';
import SkillIcon from './SkillIcon';

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Skills() {
  const [activeLayer, setActiveLayer] = useState<string>('all');
  const prefersReducedMotion = useReducedMotion();

  if (skillGroups.length === 0) return null;

  const totalCore = skillGroups.reduce((sum, g) => sum + g.skills.length, 0);
  const visibleGroups =
    activeLayer === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeLayer);

  const revealTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <Container id="skills" className="mt-10 scroll-mt-24 sm:mt-14">
      <div className="px-2 sm:px-4">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={revealTransition}
          className="mb-7 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-muted-foreground flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span
                aria-hidden="true"
                className="bg-muted-foreground/50 inline-block h-px w-3.5"
              />
              {skillsHeading.subHeading}
            </p>
            <h2 className="text-foreground mt-2 text-2xl leading-tight font-bold tracking-tight sm:text-[1.85rem]">
              {skillsHeading.heading}
              <span className="text-[#e8a86b] dark:text-[#fed7aa]">.</span>
            </h2>
            <p className="text-muted-foreground mt-1.5 max-w-[54ch] text-sm leading-relaxed">
              {skillsHeading.description}
            </p>
          </div>

          <span className="text-muted-foreground inline-flex items-center gap-2 pb-0.5 font-mono text-[11px] font-semibold tabular-nums">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-[#fed7aa] shadow-[0_0_0_3px_rgba(254,215,170,0.28)]"
            />
            {skillGroups.length} layers &middot; {totalCore} core tools
          </span>
        </motion.div>

        {/* Open Header Bar with Baseline-Aligned Underline Filter Tabs */}
        <div className="border-border flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5 pb-3.5">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-[#fed7aa] shadow-[0_0_0_3px_rgba(254,215,170,0.28)]"
            />
            <h3 className="text-foreground text-sm font-bold tracking-[-0.015em]">
              {skillsHeading.stackLabel}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter tech stack layer"
            className="inline-flex flex-wrap gap-4 sm:gap-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLayer === 'all'}
              onClick={() => setActiveLayer('all')}
              className={cn(
                'relative -mb-px cursor-pointer border-b-[1.5px] pb-3.5 font-mono text-[11px] font-semibold transition-colors',
                activeLayer === 'all'
                  ? 'text-foreground border-[#e8a86b] dark:border-[#fed7aa]'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              All
            </button>

            {skillGroups.map((group) => {
              const isActive = activeLayer === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLayer(group.id)}
                  className={cn(
                    'relative -mb-px cursor-pointer border-b-[1.5px] pb-3.5 font-mono text-[11px] font-semibold transition-colors',
                    isActive
                      ? 'text-foreground border-[#e8a86b] dark:border-[#fed7aa]'
                      : 'text-muted-foreground hover:text-foreground border-transparent',
                  )}
                >
                  {group.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Hairline-Separated Layer Rows */}
        <div className="flex flex-col">
          {visibleGroups.map((group) => {
            const idx = skillGroups.findIndex((g) => g.id === group.id);
            return (
              <motion.div
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={revealTransition}
                className="border-border border-b py-6 dark:border-white/[0.08]"
              >
                <div className="mb-4 flex items-baseline justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      className="font-mono text-[11px] font-bold tracking-[0.08em] tabular-nums"
                      style={{ color: group.accent }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h4 className="text-foreground text-[14.5px] font-bold tracking-[-0.015em]">
                      {group.label}
                    </h4>
                  </div>
                  <span className="text-muted-foreground font-mono text-[10.5px] tracking-[0.02em]">
                    {group.hint}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-2.5 gap-y-2.5 sm:grid-cols-4 sm:gap-x-3 sm:gap-y-3">
                  {group.skills.map((skill) => {
                    const isNext = skill.name === 'Next.js';
                    return (
                      <PastelHoverSurface
                        key={skill.name}
                        as="div"
                        enterMs={560}
                        leaveMs={460}
                        className="flex min-h-[48px] min-w-0 items-center rounded-[10px] px-2 py-1.5"
                      >
                        <div
                          style={
                            {
                              '--brand-bg-light': hexToRgba(skill.color, 0.08),
                              '--brand-bg-dark': hexToRgba(skill.color, 0.15),
                              '--brand-border-light': hexToRgba(skill.color, 0.22),
                              '--brand-border-dark': hexToRgba(skill.color, 0.3),
                            } as React.CSSProperties
                          }
                          className="relative z-10 flex w-full min-w-0 items-center gap-2.5"
                        >
                          <span
                            className={cn(
                              'flex size-9 shrink-0 items-center justify-center rounded-[9px] border p-[7px] transition-all duration-300',
                              'border-[var(--brand-border-light)] bg-[var(--brand-bg-light)]',
                              'dark:border-[var(--brand-border-dark)] dark:bg-[var(--brand-bg-dark)]',
                              'group-hover/pastel:border-zinc-950/15 group-hover/pastel:bg-white/75',
                              isNext &&
                                'dark:[&_circle]:stroke-white/25 dark:[&_circle]:stroke-[3.5] dark:group-hover/pastel:[&_circle]:stroke-transparent',
                            )}
                          >
                            <SkillIcon name={skill.name} color={skill.color} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="text-foreground block truncate text-[13px] leading-snug font-semibold tracking-[-0.01em] transition-colors duration-300 group-hover/pastel:text-zinc-950">
                              {skill.name}
                            </span>
                            {skill.subtitle && (
                              <span className="text-muted-foreground mt-0.5 block truncate font-mono text-[10px] leading-tight transition-colors duration-300 group-hover/pastel:text-zinc-800">
                                {skill.subtitle}
                              </span>
                            )}
                          </span>
                        </div>
                      </PastelHoverSurface>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Open Secondary Toolkit Row */}
        {alsoInToolkit.length > 0 && (
          <div className="flex flex-col gap-3 pt-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground font-mono text-[10.5px] font-bold tracking-[0.14em] uppercase">
                {skillsHeading.toolkitLabel}
              </span>
              <span className="text-muted-foreground font-mono text-[10.5px] tabular-nums">
                {alsoInToolkit.length} technologies
              </span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {alsoInToolkit.map((tech) => (
                <span
                  key={tech}
                  className="text-muted-foreground hover:text-foreground font-mono text-[11.5px] font-medium transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
