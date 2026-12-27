'use client';

import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import React, { useCallback, useEffect, useRef } from 'react';

const PASTEL_COLORS = [
  '#a7f3d0', // soft mint / emerald
  '#fed7aa', // soft peach
  '#fbcfe8', // soft pink
  '#fde68a', // soft amber
  '#bae6fd', // soft sky
  '#ddd6fe', // soft lavender
] as const;

type BubbleVariant = 'primary' | 'outline';

interface BubbleButtonBaseProps {
  children: React.ReactNode;
  variant?: BubbleVariant;
  className?: string;
  'aria-label'?: string;
}

interface BubbleButtonAsLink extends BubbleButtonBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  type?: never;
}

interface BubbleButtonAsButton extends BubbleButtonBaseProps {
  href?: undefined;
  target?: never;
  rel?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
}

export type BubbleButtonProps = BubbleButtonAsLink | BubbleButtonAsButton;

/**
 * Button/Link replicating oaksun.studio's cursor-tracking expanding bubble fill
 * and overshoot pop scale using pure GPU translate3d + scale transforms.
 */
export default function BubbleButton({
  children,
  variant = 'primary',
  className,
  ...props
}: BubbleButtonProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const posRef = useRef<HTMLSpanElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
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

  const getCoords = (e: React.MouseEvent<HTMLElement>) => {
    const el = containerRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      rect,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    const pos = posRef.current;
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!pos || !bubble || !coords) return;

    clearPending();

    const { rect, x, y } = coords;
    const targetScale = (Math.max(rect.width, rect.height) / 100) * 2.3;

    if (variant === 'primary') {
      bubble.style.backgroundColor = pickPastel();
    }

    pos.style.willChange = 'transform';
    bubble.style.willChange = 'transform';

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      bubble.style.transition = 'none';
      pos.style.transform = `translate3d(${rect.width / 2}px, ${rect.height / 2}px, 0)`;
      bubble.style.transform = `scale(${targetScale})`;
      return;
    }

    pos.style.transition = 'none';
    bubble.style.transition = 'none';
    pos.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    bubble.style.transform = 'scale(0.1)';

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      pos.style.transition = 'transform 0.12s linear';
      bubble.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      bubble.style.transform = `scale(${targetScale})`;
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
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!pos || !bubble || !coords) return;

    clearPending();

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      bubble.style.transition = 'none';
      bubble.style.transform = 'scale(0)';
      pos.style.willChange = 'auto';
      bubble.style.willChange = 'auto';
      return;
    }

    const { rect, x, y } = coords;
    const angle = Math.atan2(y - rect.height / 2, x - rect.width / 2);
    const dist = Math.max(rect.width, rect.height) * 0.65;

    pos.style.transition = 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)';
    bubble.style.transition = 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)';
    pos.style.transform = `translate3d(${x + Math.cos(angle) * dist}px, ${y + Math.sin(angle) * dist}px, 0)`;
    bubble.style.transform = 'scale(0)';

    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      pos.style.willChange = 'auto';
      bubble.style.willChange = 'auto';
    }, 480);
  };

  const baseClasses = cn(
    'group/bubble relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-lg whitespace-nowrap select-none',
    'transition-[transform,border-color,color] duration-300 ease-[cubic-bezier(0.16,2,0.68,0.96)]',
    'hover:scale-[1.06] active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100',
    '[-webkit-mask-image:-webkit-radial-gradient(white,black)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    variant === 'primary'
      ? 'bg-foreground text-background hover:text-zinc-950'
      : 'border border-black/15 bg-background text-foreground hover:border-foreground hover:text-background dark:border-white/15 dark:hover:border-white',
    className,
  );

  const innerContent = (
    <>
      <span
        ref={posRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 size-0"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <span
          ref={bubbleRef}
          className={cn(
            'block -mt-[50px] -ml-[50px] size-[100px] rounded-full',
            variant === 'outline' && 'bg-foreground',
          )}
          style={{ transform: 'scale(0)' }}
        />
      </span>
      <span className="relative z-10 inline-flex w-full items-center justify-center gap-1.5 transition-colors duration-300">
        {children}
      </span>
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link
        ref={containerRef as React.RefObject<HTMLAnchorElement>}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={props['aria-label']}
        onClick={props.onClick}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={containerRef as React.RefObject<HTMLButtonElement>}
      type={props.type ?? 'button'}
      aria-label={props['aria-label']}
      onClick={props.onClick}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
}
