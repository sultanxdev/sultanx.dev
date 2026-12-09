import React from 'react';

interface SectionDividerProps {
  className?: string;
}

/**
 * Full-width horizontal hairline with square corner markers aligned
 * to the max-w-3xl vertical page rails.
 */
export default function SectionDivider({
  className = 'my-12 sm:my-16',
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full border-t border-black/[0.07] dark:border-white/[0.08] ${className}`}
    >
      <div className="container relative mx-auto max-w-3xl">
        <span className="bg-foreground/75 absolute -top-[3.5px] -left-[3px] block size-[6px]" />
        <span className="bg-foreground/75 absolute -top-[3.5px] -right-[3px] block size-[6px]" />
      </div>
    </div>
  );
}
