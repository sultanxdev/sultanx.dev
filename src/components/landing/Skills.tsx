'use client';

import { dailyStack, skillGroups, skillsHeading } from '@/config/Skills';
import { cn } from '@/lib/utils';
import React, { useEffect, useRef, useState } from 'react';

import Container from '../common/Container';
import SkillIcon from './SkillIcon';

const GRID_COLS_CLASS: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-4',
};

const STICKY_BASE_TOP = 112;
const STICKY_STEP = 10;

function formatCount(
  count: number,
  unit: { singular: string; plural: string } = {
    singular: 'tool',
    plural: 'tools',
  },
): string {
  return `${count} ${count === 1 ? unit.singular : unit.plural}`;
}

export default function Skills() {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slots = slotRefs.current.slice(0, skillGroups.length);
    const cards = cardRefs.current.slice(0, skillGroups.length);
    if (slots.length === 0) return;

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let scrollRaf: number | null = null;
    let bound = false;

    const resetCards = () => {
      cards.forEach((card) => {
        if (!card) return;
        card.style.transform = '';
        card.style.opacity = '';
      });
    };

    const updateStack = () => {
      scrollRaf = null;
      if (motionMq.matches) return;

      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth < 640;
      const travelSpan = isMobile
        ? Math.max(180, vh * 0.42)
        : Math.max(240, vh * 0.56);
      const stickyTops = slots.map((slot, idx) =>
        slot
          ? parseFloat(getComputedStyle(slot).top) ||
            STICKY_BASE_TOP + idx * STICKY_STEP
          : STICKY_BASE_TOP + idx * STICKY_STEP,
      );
      const rects = slots.map((slot) =>
        slot ? slot.getBoundingClientRect() : null,
      );

      let nextActive = 0;

      for (let i = 0; i < slots.length; i++) {
        const card = cards[i];
        const rect = rects[i];
        if (!card || !rect) continue;

        let depth = 0;
        for (let j = i + 1; j < slots.length; j++) {
          const nextRect = rects[j];
          if (!nextRect) continue;
          const p = Math.min(
            1,
            Math.max(0, 1 - (nextRect.top - stickyTops[j]) / travelSpan),
          );
          depth += p;
        }

        if (rect.top <= stickyTops[i] + 40) {
          nextActive = i;
        }

        const scale = Math.max(0.9, 1 - depth * 0.032);
        const yShift = -(depth * 8);
        const opacity = Math.max(0.76, 1 - depth * 0.08);

        card.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }

      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateStack);
      }
    };

    const bind = () => {
      if (!bound) {
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate, { passive: true });
        bound = true;
      }
      resetCards();
      updateStack();
    };

    const unbind = () => {
      if (bound) {
        window.removeEventListener('scroll', scheduleUpdate);
        window.removeEventListener('resize', scheduleUpdate);
        bound = false;
      }
      if (scrollRaf !== null) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
      resetCards();
    };

    const evaluate = () => {
      if (motionMq.matches) unbind();
      else bind();
    };

    motionMq.addEventListener('change', evaluate);
    evaluate();

    return () => {
      unbind();
      motionMq.removeEventListener('change', evaluate);
    };
  }, []);

  const handleJump = (idx: number) => {
    const slot = slotRefs.current[idx];
    if (!slot) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const topOffset = STICKY_BASE_TOP + idx * STICKY_STEP;
    const targetY = Math.max(
      0,
      window.scrollY + slot.getBoundingClientRect().top - topOffset,
    );
    window.scrollTo({
      top: targetY,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  if (skillGroups.length === 0) return null;

  const totalGroups = String(skillGroups.length).padStart(2, '0');

  return (
    <Container id="skills" className="mt-10 scroll-mt-24 sm:mt-14">
      {/* Header */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-muted-foreground flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span
              aria-hidden="true"
              className="bg-muted-foreground/50 inline-block h-px w-3.5"
            />
            {skillsHeading.subHeading}
          </p>
          <h2 className="text-foreground mt-1.5 text-2xl font-bold tracking-tight sm:text-[1.75rem]">
            {skillsHeading.heading}
            <span className="text-emerald-500">.</span>
          </h2>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            {skillsHeading.description}
          </p>
        </div>

        <span className="border-border text-muted-foreground inline-flex w-fit items-center gap-1.5 rounded-full border bg-zinc-50 px-3 py-1 font-mono text-[10.5px] font-semibold dark:border-white/[0.08] dark:bg-[#111113]">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-500"
          />
          {totalGroups} layers &middot;{' '}
          {skillGroups.reduce((sum, g) => sum + g.skills.length, 0)} technologies
        </span>
      </div>

      {/* Daily Stack Highlight Strip */}
      {dailyStack.length > 0 && (
        <div className="border-border mb-5 flex flex-col gap-3 rounded-xl border bg-zinc-50 px-4 py-3.5 sm:px-5 sm:py-4 dark:border-white/[0.08] dark:bg-[#111113]">
          <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-600 uppercase dark:text-emerald-400">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-500"
            />
            Daily Stack
          </span>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {dailyStack.map((name) => (
              <span
                key={name}
                className="border-border bg-background text-foreground inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/35 dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:hover:border-emerald-400/35"
              >
                <span className="flex size-[18px] shrink-0 items-center justify-center">
                  <SkillIcon name={name} color="#10b981" />
                </span>
                <span className="truncate">{name}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Sticky Jump Navigation */}
      <nav
        aria-label="Jump to skill layer"
        className="bg-background/90 sticky top-[56px] z-10 mb-4 flex flex-nowrap items-center gap-1.5 overflow-x-auto py-2.5 backdrop-blur-md [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {skillGroups.map((group, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => handleJump(idx)}
              className={cn(
                'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap transition-colors',
                isActive
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-zinc-50 text-muted-foreground hover:text-foreground dark:border-white/[0.08] dark:bg-[#111113] dark:hover:border-white/15',
              )}
            >
              <span>{String(idx + 1).padStart(2, '0')}</span>
              <span>{group.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Sticky Stacked Skill Cards */}
      <div className="relative pb-2">
        {skillGroups.map((group, idx) => {
          const isLast = idx === skillGroups.length - 1;
          const cols = group.columns ?? 4;
          return (
            <div
              key={group.id}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              style={{ top: `${STICKY_BASE_TOP + idx * STICKY_STEP}px` }}
              className={cn('sticky', !isLast && 'mb-[18vh] sm:mb-[20vh]')}
            >
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="border-border origin-top rounded-2xl border bg-zinc-50 p-4 shadow-sm transition-colors duration-200 will-change-[transform,opacity] sm:p-6 dark:border-white/[0.08] dark:bg-[#111113] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.45)]"
              >
                {/* Card Header */}
                <div className="border-border/80 mb-4 flex items-start justify-between gap-4 border-b pb-3.5 sm:mb-5 sm:pb-4 dark:border-white/[0.08]">
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                      {String(idx + 1).padStart(2, '0')} / {totalGroups}
                    </span>
                    <h3 className="text-foreground mt-1 text-lg font-bold tracking-tight sm:text-xl">
                      {group.label}
                    </h3>
                    <p className="text-muted-foreground mt-0.5 text-[13px] leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                  <span className="border-border bg-background/80 text-muted-foreground mt-0.5 shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold whitespace-nowrap dark:border-white/[0.08] dark:bg-[#0b0b0d]">
                    {formatCount(group.skills.length, group.unit)}
                  </span>
                </div>

                {/* Balanced Technology Icon Grid */}
                <div className={cn('grid gap-2.5 sm:gap-3', GRID_COLS_CLASS[cols])}>
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/tile border-border bg-background/80 flex min-h-[52px] min-w-0 items-center gap-2.5 rounded-xl border px-2.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/35 motion-reduce:hover:translate-y-0 sm:px-3 dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:hover:border-emerald-400/35"
                    >
                      <span className="border-border flex size-7 shrink-0 items-center justify-center rounded-lg border bg-zinc-50 p-1.5 sm:size-[30px] dark:border-white/[0.08] dark:bg-[#111113]">
                        <SkillIcon name={skill.name} color={skill.color} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="text-foreground block truncate text-xs leading-tight font-semibold tracking-[-0.01em]">
                          {skill.name}
                        </span>
                        {skill.subtitle && (
                          <span className="text-muted-foreground mt-0.5 block truncate font-mono text-[9.5px] leading-tight">
                            {skill.subtitle}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
