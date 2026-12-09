'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

interface AsciiPortraitProps {
  src: string;
  alt: string;
  className?: string;
  cellSize?: number;
  sizes?: string;
  priority?: boolean;
}

/**
 * Lightweight, zero-overhead portrait DP component backed by Next.js Image
 * optimization (no heavy inline SVG node trees or canvas hydration flicker).
 */
export default function AsciiPortrait({
  src,
  alt,
  className,
  sizes = '(max-width: 767px) 100vw, 240px',
  priority = false,
}: AsciiPortraitProps) {
  return (
    <div
      className={cn(
        'group border-secondary relative aspect-square size-60 max-w-full shrink-0 overflow-hidden rounded-md border-2 bg-[#0b0b0d] transition-colors duration-200 hover:border-violet-500/45 dark:border-white/15 dark:hover:border-violet-400/45',
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-500/0 via-transparent to-violet-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}
