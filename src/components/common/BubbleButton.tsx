'use client';

import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import React, { useCallback, useRef } from 'react';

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
 * and overshoot pop scale on hover, without requiring GSAP.
 */
export default function BubbleButton({
  children,
  variant = 'primary',
  className,
  ...props
}: BubbleButtonProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const lastColorRef = useRef<string>('');
  const scaleRef = useRef<number>(2);

  const pickPastel = useCallback(() => {
    let next: string = PASTEL_COLORS[0];
    do {
      next = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
    } while (next === lastColorRef.current);
    lastColorRef.current = next;
    return next;
  }, []);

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
    const bubble = bubbleRef.current;
    const coords = getCoords(e);
    if (!bubble || !coords) return;

    const { rect, x, y } = coords;
    const targetScale = Math.max(rect.width, rect.height) / 100 * 2.3;
    scaleRef.current = targetScale;

    if (variant === 'primary') {
      bubble.style.backgroundColor = pickPastel();
    }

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
    bubble.style.transform = 'translate(-50%, -50%) scale(0.1)';
    // Commit starting frame before animating expansion
    void bubble.offsetWidth;
    bubble.style.transition =
      'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), left 0.1s linear, top 0.1s linear';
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
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const angle = Math.atan2(y - cy, x - cx);
    const dist = Math.max(rect.width, rect.height) * 0.65;
    const exitX = x + Math.cos(angle) * dist;
    const exitY = y + Math.sin(angle) * dist;

    bubble.style.transition =
      'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1), left 0.45s cubic-bezier(0.4, 0, 0.2, 1), top 0.45s cubic-bezier(0.4, 0, 0.2, 1)';
    bubble.style.left = `${exitX}px`;
    bubble.style.top = `${exitY}px`;
    bubble.style.transform = 'translate(-50%, -50%) scale(0)';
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
        ref={bubbleRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-0 left-0 size-[100px] rounded-full will-change-transform',
          variant === 'outline' && 'bg-foreground',
        )}
        style={{ transform: 'translate(-50%, -50%) scale(0)' }}
      />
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
