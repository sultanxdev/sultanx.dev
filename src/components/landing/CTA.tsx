'use client';

import { ctaConfig } from '@/config/CTA';
import { useHapticFeedback } from '@/hooks/use-haptic-feedback';
import Cal, { getCalApi } from '@calcom/embed-react';
import { motion, useReducedMotion } from 'motion/react';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import BubbleButton from '../common/BubbleButton';
import Container from '../common/Container';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

const PASTEL_COLORS = [
  '#a7f3d0', // soft mint
  '#fed7aa', // soft peach
  '#fbcfe8', // soft pink
  '#fde68a', // soft amber
  '#bae6fd', // soft sky
  '#ddd6fe', // soft lavender
] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34a9.98 9.98 0 0 0 4.92 1.29h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.58 2 12.04 2Zm5.84 14.17c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.15.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.08.12.08.69-.16 1.37Z" />
    </svg>
  );
}

interface CallToActionProps {
  profileImage?: string;
  profileAlt?: string;
  linkText?: string;
  calLink?: string;
  preText?: string;
}

export default function CTA({
  linkText = ctaConfig.linkText,
  calLink = ctaConfig.calLink,
  preText = ctaConfig.preText,
}: CallToActionProps) {
  const { triggerHaptic, isMobile } = useHapticFeedback();
  const [showCalPopup, setShowCalPopup] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const lastColorRef = useRef<string>('');
  const leaveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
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

  useEffect(() => {
    const cal = async () => {
      try {
        const calApi = await getCalApi();
        if (calApi) {
          calApi('on', {
            action: 'bookingSuccessful',
            callback: () => {
              setShowCalPopup(false);
            },
          });
        }
      } catch (error) {
        console.error('Failed to initialize Cal API:', error);
      }
    };
    cal();
  }, []);

  const handleButtonClick = () => {
    if (isMobile()) {
      triggerHaptic('medium');
    }
    setShowCalPopup(true);
  };

  const handleCardEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow || prefersReducedMotion) return;
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.willChange = 'transform, opacity';
    glow.style.background = `radial-gradient(circle, ${pickPastel()} 0%, transparent 68%)`;
    glow.style.transition = 'none';
    glow.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0) scale(0.85)`;
    requestAnimationFrame(() => {
      glow.style.transition =
        'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)';
      glow.style.opacity = '0.28';
      glow.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0) scale(1)`;
    });
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow || prefersReducedMotion) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0) scale(1)`;
  };

  const handleCardLeave = () => {
    const glow = glowRef.current;
    if (!glow) return;
    glow.style.opacity = '0';
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      glow.style.willChange = 'auto';
    }, 720);
  };

  return (
    <>
      <Container className="mt-12 sm:mt-16">
        <motion.div
          ref={cardRef}
          onMouseEnter={handleCardEnter}
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
          className="border-border relative overflow-hidden rounded-2xl border bg-zinc-50 p-8 transition-colors duration-300 sm:p-12 dark:border-white/[0.1] dark:bg-[#111113]"
        >
          {/* Pastel top accent hairline matching the BubbleButton hover palette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#a7f3d0] via-[#fbcfe8] to-[#ddd6fe] opacity-80 dark:opacity-65"
          />

          {/* Soft ambient pastel washes (radial gradients avoid heavy blur rasterization) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(221,214,254,0.45)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(221,214,254,0.16)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 size-80 rounded-full bg-[radial-gradient(circle,rgba(254,215,170,0.42)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(251,207,232,0.14)_0%,transparent_70%)]"
          />

          {/* Interactive slow GPU-composited cursor-tracking pastel spotlight */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 size-[400px] rounded-full opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              background: `radial-gradient(circle, ${PASTEL_COLORS[5]} 0%, transparent 68%)`,
              transform: 'translate3d(0, 0, 0) scale(0.85)',
            }}
          />

          <div className="relative z-10 flex flex-col gap-7">
            <div className="max-w-xl">
              <div className="mb-3.5 flex flex-wrap items-center gap-3">
                <span className="text-muted-foreground flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span
                    aria-hidden="true"
                    className="bg-muted-foreground/50 inline-block h-px w-3.5"
                  />
                  {ctaConfig.eyebrow}
                </span>
                <span className="border-border bg-background/80 text-foreground inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium dark:border-white/12 dark:bg-white/[0.04]">
                  <span
                    className="size-1.5 animate-pulse rounded-full bg-[#c4b5fd]"
                    aria-hidden="true"
                  />
                  {ctaConfig.availability}
                </span>
              </div>

              <h2 className="text-foreground mb-2.5 text-2xl font-bold tracking-tight text-balance sm:text-[2rem] sm:leading-[1.15]">
                {preText}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
                {ctaConfig.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Book a Free Call */}
              <BubbleButton
                onClick={handleButtonClick}
                variant="primary"
                className="h-11 gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                <span>{linkText}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="transition-transform duration-200 group-hover/bubble:translate-x-0.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </BubbleButton>

              {/* WhatsApp */}
              <BubbleButton
                href={ctaConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                aria-label="Message on WhatsApp +91 9507374902"
                className="h-11 gap-2 px-4 py-2.5 text-sm font-medium"
              >
                <WhatsAppIcon className="size-4" />
                <span>{ctaConfig.whatsappLabel}</span>
              </BubbleButton>

              {/* Email */}
              <BubbleButton
                href={ctaConfig.emailHref}
                variant="outline"
                className="h-11 gap-2 px-4 py-2.5 text-sm font-medium"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email</span>
              </BubbleButton>

              {/* X (Twitter) */}
              <BubbleButton
                href={ctaConfig.xHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                variant="outline"
                className="size-11 p-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </BubbleButton>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Cal.com Dialog */}
      <Dialog open={showCalPopup} onOpenChange={setShowCalPopup}>
        <DialogContent className="max-h-[90vh] max-w-[calc(100vw-2rem)] overflow-hidden sm:max-w-[calc(100vw-4rem)] md:max-w-4xl">
          <DialogHeader>
            <DialogTitle>Book a Meeting</DialogTitle>
            <DialogDescription>
              Schedule a time to connect and discuss opportunities
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[calc(90vh-220px)] overflow-y-auto rounded-lg">
            <Cal
              calLink={calLink}
              config={{
                name: 'Portfolio Visitor',
                email: '',
                notes: 'Booked from portfolio website',
              }}
              className="h-[500px] w-full rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
