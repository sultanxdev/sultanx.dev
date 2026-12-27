'use client';

import { cn } from '@/lib/utils';
import React, { useCallback, useEffect, useRef } from 'react';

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
 * Reusable GPU-composited cursor-tracking pastel bubble hover surface.
 * Uses pure translate3d + scale (no left/top layout/paint work) and enables
 * will-change only during active hover to keep idle GPU memory near zero.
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
  const posRef = useRef<HTMLSpanElement | null>(null);
  const scaleRef = useRef<HTMLSpanElement | null>(null);
  const lastColorRef = useRef<string>('');
  const rafRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
    };
  }, []);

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

  const clearPending = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const pos = posRef.current;
    const scaler = scaleRef.current;
    const coords = getCoords(e);
    if (!pos || !scaler || !coords) return;

    clearPending();

    const { rect, x, y } = coords;
    const targetScale = (Math.max(rect.width, rect.height) / 100) * 2.25;
    scaler.style.backgroundColor = pickPastel();
    pos.style.willChange = 'transform';
    scaler.style.willChange = 'transform';

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      scaler.style.transition = 'none';
      pos.style.transform = `translate3d(${rect.width / 2}px, ${rect.height / 2}px, 0)`;
      scaler.style.transform = `scale(${targetScale})`;
      return;
    }

    pos.style.transition = 'none';
    scaler.style.transition = 'none';
    pos.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    scaler.style.transform = 'scale(0.08)';

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      pos.style.transition =
        'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      scaler.style.transition = `transform ${enterMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      scaler.style.transform = `scale(${targetScale})`;
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const pos = posRef.current;
    const coords = getCoords(e);
    if (!pos || !coords) return;
    pos.style.transform = `translate3d(${coords.x}px, ${coords.y}px, 0)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    const pos = posRef.current;
    const scaler = scaleRef.current;
    const coords = getCoords(e);
    if (!pos || !scaler || !coords) return;

    clearPending();

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      scaler.style.transition = 'none';
      scaler.style.transform = 'scale(0)';
      pos.style.willChange = 'auto';
      scaler.style.willChange = 'auto';
      return;
    }

    const { rect, x, y } = coords;
    const angle = Math.atan2(y - rect.height / 2, x - rect.width / 2);
    const dist = Math.max(rect.width, rect.height) * 0.5;
    pos.style.transition = `transform ${leaveMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    scaler.style.transition = `transform ${leaveMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    pos.style.transform = `translate3d(${x + Math.cos(angle) * dist}px, ${y + Math.sin(angle) * dist}px, 0)`;
    scaler.style.transform = 'scale(0)';

    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      pos.style.willChange = 'auto';
      scaler.style.willChange = 'auto';
    }, leaveMs + 30);
  };

  const sharedClasses = cn(
    'group/pastel relative isolate overflow-hidden',
    'transition-transform duration-300 ease-[cubic-bezier(0.16,1.65,0.55,1)] hover:scale-[1.018] motion-reduce:hover:scale-100',
    '[-webkit-mask-image:-webkit-radial-gradient(white,black)]',
    className,
  );

  const bubbleLayer = (
    <span
      ref={posRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 size-0"
      style={{ transform: 'translate3d(0, 0, 0)' }}
    >
      <span
        ref={scaleRef}
        className="block -mt-[50px] -ml-[50px] size-[100px] rounded-full"
        style={{ transform: 'scale(0)' }}
      />
    </span>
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
