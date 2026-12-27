'use client';

import { cn } from '@/lib/utils';
import React, { useCallback, useRef } from 'react';

export const PASTEL_COLORS = [
  '#a7f3d0', // soft mint
  '#fed7aa', // soft peach
  '#fbcfe8', // soft pink
  '#fde68a', // soft amber
  '#bae6fd', // soft sky
  '#ddd6fe', // soft lavender
] as const;

type SurfaceElement = 'div' | 'article' | 'a';

interface PastelHoverSurfaceProps {
  as?: SurfaceElement;
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  /** Expansion duration in ms (default: 720ms matching Selected Engineering Work) */
  enterMs?: number;
  /** Exit collapse duration in ms (default: 600ms) */
  leaveMs?: number;
}

/**
 * Reusable cursor-tracking pastel bubble hover surface matching the
 * Selected Engineering Work / SULTAN / BubbleButton interaction.
 * Exposes `group/pastel` for child contrast inversion on hover.
 */
export default function PastelHoverSurface({
  as = 'div',
  children,
  className,
  href,
  target,
  rel,
  ariaLabel,
  enterMs = 720,
  leaveMs = 600,
}: PastelHoverSurfaceProps) {
  const surfaceRef = useRef<HTMLElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const lastColorRef = useRef<string>('');
  const scaleRef = useRef<number>(3);

  const pickPastel = useCallback(() => {
    let next: string = PASTEL_COLORS[0];
    do {
      next = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
    } while (next === lastColorRef.current);
    lastColorRef.current = next;
    return next;
  }, []);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getCoords = (e: React.MouseEvent<HTMLElement>) => {
    const el = surfaceRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return { rect, x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!bubble || !coords) return;

    const { rect, x, y } = coords;
    const targetScale = (Math.max(rect.width, rect.height) / 100) * 2.25;
    scaleRef.current = targetScale;
    bubble.style.backgroundColor = pickPastel();

    if (prefersReducedMotion()) {
      bubble.style.transition = 'none';
      bubble.style.left = '50%';
      bubble.style.top = '50%';
      bubble.style.transform = `translate(-50%, -50%) scale(${targetScale})`;
      return;
    }

    bubble.style.transition = 'none';
    bubble.style.left = `${x}px`;
    bubble.style.top = `${y}px`;
    bubble.style.transform = 'translate(-50%, -50%) scale(0.08)';
    void bubble.offsetWidth;
    bubble.style.transition = `transform ${enterMs}ms cubic-bezier(0.22, 1, 0.36, 1), left 240ms cubic-bezier(0.22, 1, 0.36, 1), top 240ms cubic-bezier(0.22, 1, 0.36, 1)`;
    bubble.style.transform = `translate(-50%, -50%) scale(${targetScale})`;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!bubble || !coords) return;
    bubble.style.left = `${coords.x}px`;
    bubble.style.top = `${coords.y}px`;
    bubble.style.transform = `translate(-50%, -50%) scale(${scaleRef.current})`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!bubble || !coords) return;

    if (prefersReducedMotion()) {
      bubble.style.transition = 'none';
      bubble.style.transform = 'translate(-50%, -50%) scale(0)';
      return;
    }

    const { rect, x, y } = coords;
    const angle = Math.atan2(y - rect.height / 2, x - rect.width / 2);
    const dist = Math.max(rect.width, rect.height) * 0.5;
    bubble.style.transition = `transform ${leaveMs}ms cubic-bezier(0.4, 0, 0.2, 1), left ${leaveMs}ms cubic-bezier(0.4, 0, 0.2, 1), top ${leaveMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    bubble.style.left = `${x + Math.cos(angle) * dist}px`;
    bubble.style.top = `${y + Math.sin(angle) * dist}px`;
    bubble.style.transform = 'translate(-50%, -50%) scale(0)';
  };

  const sharedClasses = cn(
    'group/pastel relative isolate overflow-hidden',
    'transition-transform duration-300 ease-[cubic-bezier(0.16,1.65,0.55,1)] hover:scale-[1.018] motion-reduce:hover:scale-100',
    '[-webkit-mask-image:-webkit-radial-gradient(white,black)]',
    className,
  );

  const bubbleLayer = (
    <span
      ref={bubbleRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 size-[100px] rounded-full will-change-transform"
      style={{ transform: 'translate(-50%, -50%) scale(0)' }}
    />
  );

  if (as === 'a') {
    return (
      <a
        ref={surfaceRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={sharedClasses}
      >
        {bubbleLayer}
        {children}
      </a>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={surfaceRef as React.RefObject<HTMLElement>}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={sharedClasses}
      >
        {bubbleLayer}
        {children}
      </article>
    );
  }

  return (
    <div
      ref={surfaceRef as React.RefObject<HTMLDivElement>}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={sharedClasses}
    >
      {bubbleLayer}
      {children}
    </div>
  );
}
