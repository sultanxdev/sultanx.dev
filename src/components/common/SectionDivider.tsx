import React from 'react';

interface SectionDividerProps {
  className?: string;
}

/**
 * Full-width horizontal hairline with centered square dots at the
 * max-w-3xl vertical rail intersections (black in light mode, light in dark mode).
 */
export default function SectionDivider({
  className = 'my-12 sm:my-16',
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full border-t border-black/[0.07] dark:border-white/[0.08] ${className}`}
    >
      <div className="pointer-events-none mx-auto hidden w-full max-w-3xl sm:block">
        <div className="relative h-0 w-full">
          <span className="absolute -top-[0.5px] left-[0.5px] z-30 block size-[6px] -translate-x-1/2 -translate-y-1/2 bg-black dark:bg-white/90" />
          <span className="absolute -top-[0.5px] right-[0.5px] z-30 block size-[6px] translate-x-1/2 -translate-y-1/2 bg-black dark:bg-white/90" />
        </div>
      </div>
    </div>
  );
}
