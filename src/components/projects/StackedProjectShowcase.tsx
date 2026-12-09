'use client';

import { type Project } from '@/types/project';
import React, { useEffect, useRef, useState } from 'react';

import SectionHeading from '../common/SectionHeading';
import { StackedProjectCard } from './StackedProjectCard';

interface StackedProjectShowcaseProps {
  projects: Project[];
}

/**
 * Scroll-driven sticky stacked project showcase for desktop & tablet,
 * gracefully degrading to a clean vertical card list on mobile and under
 * prefers-reduced-motion without hijacking browser scrolling.
 */
export function StackedProjectShowcase({
  projects,
}: StackedProjectShowcaseProps) {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slots = slotRefs.current.slice(0, projects.length);
    const cards = cardRefs.current.slice(0, projects.length);
    if (slots.length === 0) return;

    const desktopMq = window.matchMedia('(min-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let scrollRaf: number | null = null;
    let scrollBound = false;
    let mobileObserver: IntersectionObserver | null = null;

    const resetCardStyles = () => {
      cards.forEach((card) => {
        if (!card) return;
        card.style.transform = '';
        card.style.opacity = '';
        card.style.transition = '';
      });
    };

    const updateStackScrub = () => {
      scrollRaf = null;
      if (!desktopMq.matches || motionMq.matches) return;

      const vh = window.innerHeight || 800;
      const travelSpan = Math.max(240, vh * 0.56);
      const stickyTops = slots.map((slot) =>
        slot ? parseFloat(getComputedStyle(slot).top) || 80 : 80,
      );
      const rects = slots.map((slot) =>
        slot ? slot.getBoundingClientRect() : null,
      );

      let nextActive = 0;

      for (let i = 0; i < slots.length; i++) {
        const card = cards[i];
        const rect = rects[i];
        if (!card || !rect) continue;

        let totalDepth = 0;
        for (let j = i + 1; j < slots.length; j++) {
          const nextRect = rects[j];
          if (!nextRect) continue;
          const p = Math.min(
            1,
            Math.max(0, 1 - (nextRect.top - stickyTops[j]) / travelSpan),
          );
          totalDepth += p;
        }

        if (rect.top <= stickyTops[i] + 40) {
          nextActive = i;
        }

        const scale = Math.max(0.89, 1 - totalDepth * 0.036);
        const yShift = -(totalDepth * 8);
        const opacity = Math.max(0.76, 1 - totalDepth * 0.085);

        card.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
      }

      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleScrub = () => {
      if (scrollRaf === null) {
        scrollRaf = requestAnimationFrame(updateStackScrub);
      }
    };

    const bindDesktop = () => {
      if (mobileObserver) {
        mobileObserver.disconnect();
        mobileObserver = null;
      }
      if (!scrollBound) {
        window.addEventListener('scroll', scheduleScrub, { passive: true });
        window.addEventListener('resize', scheduleScrub, { passive: true });
        scrollBound = true;
      }
      resetCardStyles();
      updateStackScrub();
    };

    const bindMobileOrReduced = () => {
      if (scrollBound) {
        window.removeEventListener('scroll', scheduleScrub);
        window.removeEventListener('resize', scheduleScrub);
        scrollBound = false;
      }
      if (scrollRaf !== null) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
      resetCardStyles();

      if (
        !motionMq.matches &&
        !desktopMq.matches &&
        'IntersectionObserver' in window
      ) {
        cards.forEach((card) => {
          if (!card) return;
          card.style.opacity = '0';
          card.style.transform = 'translate3d(0, 18px, 0)';
        });

        mobileObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const target = entry.target as HTMLElement;
              target.style.transition =
                'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease';
              target.style.opacity = '1';
              target.style.transform = 'translate3d(0, 0, 0)';
              mobileObserver?.unobserve(target);
            });
          },
          { threshold: 0.12 },
        );

        cards.forEach((card) => {
          if (card) mobileObserver?.observe(card);
        });
      }
    };

    const evaluateMode = () => {
      if (desktopMq.matches && !motionMq.matches) {
        bindDesktop();
      } else {
        bindMobileOrReduced();
      }
    };

    desktopMq.addEventListener('change', evaluateMode);
    motionMq.addEventListener('change', evaluateMode);
    evaluateMode();

    return () => {
      if (scrollBound) {
        window.removeEventListener('scroll', scheduleScrub);
        window.removeEventListener('resize', scheduleScrub);
      }
      if (mobileObserver) {
        mobileObserver.disconnect();
      }
      if (scrollRaf !== null) {
        cancelAnimationFrame(scrollRaf);
      }
      desktopMq.removeEventListener('change', evaluateMode);
      motionMq.removeEventListener('change', evaluateMode);
    };
  }, [projects.length]);

  const handleJump = (idx: number) => {
    const slot = slotRefs.current[idx];
    if (!slot) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rectTop = window.scrollY + slot.getBoundingClientRect().top;
    const stickyOffset = 80 + idx * 14;
    window.scrollTo({
      top: Math.max(0, rectTop - stickyOffset),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeading subHeading="Featured" heading="Projects" />

        <div
          aria-label="Featured project index"
          className="hidden items-center gap-1.5 md:inline-flex"
        >
          {projects.map((project, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isActive = activeIndex === idx;
            return (
              <button
                key={project.title}
                type="button"
                onClick={() => handleJump(idx)}
                aria-label={`Jump to project ${num} ${project.title}`}
                className={`cursor-pointer rounded-md border px-2 py-1 font-mono text-[11.5px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'bg-foreground text-background border-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground hover:border-black/25 dark:hover:border-white/25'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex flex-col gap-8 md:gap-[clamp(240px,34vh,360px)]">
        {projects.map((project, idx) => (
          <div
            key={project.title}
            ref={(el) => {
              slotRefs.current[idx] = el;
            }}
            data-stack-index={idx}
            style={
              {
                '--stack-top': `${80 + idx * 14}px`,
                zIndex: idx + 1,
              } as React.CSSProperties
            }
            className="relative w-full md:sticky md:top-[var(--stack-top)] motion-reduce:static!"
          >
            <StackedProjectCard
              project={project}
              index={idx}
              cardRef={(el) => {
                cardRefs.current[idx] = el;
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
