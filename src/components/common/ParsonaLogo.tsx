import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

interface ParsonaLogoProps {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}

/**
 * Adaptive Parsona company logo (dark mark in light mode, white mark in dark mode).
 */
export default function ParsonaLogo({
  size = 24,
  className,
  alt = 'Parsona logo',
  priority = false,
}: ParsonaLogoProps) {
  return (
    <>
      <Image
        src="/company/parsona-logo-light.png"
        alt={alt}
        width={size}
        height={size}
        priority={priority}
        className={cn('block shrink-0 object-contain dark:hidden', className)}
      />
      <Image
        src="/company/parsona-logo-dark.png"
        alt={alt}
        width={size}
        height={size}
        priority={priority}
        className={cn('hidden shrink-0 object-contain dark:block', className)}
      />
    </>
  );
}
