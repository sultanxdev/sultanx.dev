'use client';

import { navbarConfig } from '@/config/Navbar';
import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

import BubbleButton from './BubbleButton';
import SectionDivider from './SectionDivider';
import { ThemeToggleButton } from './ThemeSwitch';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-background/25 supports-[backdrop-filter]:bg-background/15 sticky top-0 z-50 w-full backdrop-blur-md">
      <div className="container mx-auto max-w-3xl px-4 sm:border-x sm:border-black/[0.07] sm:dark:border-white/[0.08]">
        <nav
          aria-label="Primary navigation"
          className="flex h-14 items-center justify-between gap-4"
        >
          <div className="flex items-center gap-6">
            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-md focus:outline-none md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <span
                className={`bg-foreground block h-0.5 w-5 transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span
                className={`bg-foreground block h-0.5 w-5 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`bg-foreground block h-0.5 w-5 transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </button>

            {/* Desktop nav links */}
            <div className="hidden items-center gap-6 md:flex">
              {navbarConfig.navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'text-sm font-medium transition-colors duration-150',
                      active
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right side: Hire Me & Theme toggle */}
          <div className="flex items-center gap-2">
            <BubbleButton
              href="/contact"
              variant="primary"
              className="px-3 py-1.5 text-xs font-semibold"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500 transition-colors duration-300 group-hover/bubble:bg-zinc-950"
              />
              <span>Hire Me</span>
            </BubbleButton>
            <ThemeToggleButton variant="circle" start="top-right" blur />
          </div>
        </nav>
      </div>

      <SectionDivider className="my-0" />

      <div className="container mx-auto max-w-3xl px-4">
        {/* Mobile dropdown menu */}
        {isOpen && (
          <div className="pb-3 md:hidden">
            <div className="border-border/80 bg-background/90 rounded-xl border p-2 shadow-xl backdrop-blur-xl dark:border-white/10">
              <div className="flex flex-col gap-1">
                {navbarConfig.navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200',
                        active
                          ? 'bg-accent text-foreground'
                          : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
