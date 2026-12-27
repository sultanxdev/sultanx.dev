'use client';

import { footerConfig } from '@/config/Footer';
import { heroConfig } from '@/config/Hero';
import { ArrowUp, FileText, Send, User } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, { useCallback, useId, useRef } from 'react';

import Container from './Container';
import SectionDivider from './SectionDivider';

const PASTEL_COLORS = [
  '#a7f3d0', // soft mint / emerald
  '#fed7aa', // soft peach
  '#fbcfe8', // soft pink
  '#fde68a', // soft amber
  '#bae6fd', // soft sky
  '#ddd6fe', // soft lavender
] as const;

const WATERMARK_VIEWBOX_W = 768;
const WATERMARK_VIEWBOX_H = 156;
const WATERMARK_BUBBLE_SCALE = 10.2;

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

export default function Footer() {
  const year = new Date().getFullYear();
  const gradientId = useId();
  const textClipId = useId();

  const watermarkSvgRef = useRef<SVGSVGElement | null>(null);
  const bubblePosRef = useRef<SVGGElement | null>(null);
  const bubbleCircleRef = useRef<SVGCircleElement | null>(null);
  const lastColorRef = useRef<string>('');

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

  const getSvgCoords = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = watermarkSvgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * WATERMARK_VIEWBOX_W,
      y: ((e.clientY - rect.top) / rect.height) * WATERMARK_VIEWBOX_H,
    };
  };

  const handleWatermarkEnter = (e: React.MouseEvent<SVGSVGElement>) => {
    const pos = bubblePosRef.current;
    const circle = bubbleCircleRef.current;
    const coords = getSvgCoords(e);
    if (!pos || !circle || !coords) return;

    circle.setAttribute('fill', pickPastel());

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      circle.style.transition = 'none';
      pos.style.transform = `translate(${coords.x}px, ${coords.y}px)`;
      circle.style.transform = `scale(${WATERMARK_BUBBLE_SCALE})`;
      return;
    }

    pos.style.transition = 'none';
    circle.style.transition = 'none';
    pos.style.transform = `translate(${coords.x}px, ${coords.y}px)`;
    circle.style.transform = 'scale(0.08)';
    // Commit starting frame before expanding
    void circle.getBoundingClientRect();
    pos.style.transition = 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)';
    circle.style.transition = 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)';
    circle.style.transform = `scale(${WATERMARK_BUBBLE_SCALE})`;
  };

  const handleWatermarkMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (prefersReducedMotion()) return;
    const pos = bubblePosRef.current;
    const coords = getSvgCoords(e);
    if (!pos || !coords) return;
    pos.style.transform = `translate(${coords.x}px, ${coords.y}px)`;
  };

  const handleWatermarkLeave = (e: React.MouseEvent<SVGSVGElement>) => {
    const pos = bubblePosRef.current;
    const circle = bubbleCircleRef.current;
    const coords = getSvgCoords(e);
    if (!pos || !circle || !coords) return;

    if (prefersReducedMotion()) {
      pos.style.transition = 'none';
      circle.style.transition = 'none';
      circle.style.transform = 'scale(0)';
      return;
    }

    const cx = WATERMARK_VIEWBOX_W / 2;
    const cy = WATERMARK_VIEWBOX_H / 2;
    const angle = Math.atan2(coords.y - cy, coords.x - cx);
    const exitX = coords.x + Math.cos(angle) * 260;
    const exitY = coords.y + Math.sin(angle) * 260;

    pos.style.transition = 'transform 0.85s cubic-bezier(0.4, 0, 0.2, 1)';
    circle.style.transition = 'transform 0.85s cubic-bezier(0.4, 0, 0.2, 1)';
    pos.style.transform = `translate(${exitX}px, ${exitY}px)`;
    circle.style.transform = 'scale(0)';
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background text-foreground relative mb-0 pb-0 dark:bg-[#0b0c09] dark:text-white">
      <SectionDivider className="my-0" />

      {/* Main 3-column footer content */}
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1.55fr_0.75fr_1fr]">
          {/* Brand Column (no action buttons here) */}
          <div className="col-span-2 sm:col-span-1">
            <Link
              href="/"
              className="group mb-4 inline-flex items-center gap-3"
            >
              <Image
                src={heroConfig.avatar}
                alt={heroConfig.name}
                width={38}
                height={38}
                className="size-[38px] rounded-lg border border-black/10 object-cover shadow-sm transition-transform duration-200 group-hover:scale-[1.03] dark:border-white/15"
              />
              <div className="flex flex-col">
                <span className="text-sm leading-tight font-bold tracking-tight">
                  {heroConfig.name}
                  <span className="text-emerald-500">.</span>
                </span>
                <span className="text-muted-foreground mt-0.5 text-[11px] dark:text-white/50">
                  Founding Engineer, {footerConfig.company.label}
                </span>
              </div>
            </Link>

            <p className="text-muted-foreground max-w-[20rem] text-[13px] leading-relaxed dark:text-white/60">
              {footerConfig.description}
            </p>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="text-muted-foreground mb-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase dark:text-white/45">
              Explore
            </h3>
            <nav
              className="flex flex-col gap-2.5 text-[13px] font-medium"
              aria-label="Footer explore links"
            >
              {footerConfig.exploreLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="oaksun-link text-foreground/75 hover:text-foreground w-fit transition-colors dark:text-white/70 dark:hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect Column — clean single-line links matching old footer style */}
          <div>
            <h3 className="text-muted-foreground mb-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase dark:text-white/45">
              Connect
            </h3>
            <nav
              className="flex flex-col gap-2.5 text-[13px] font-medium"
              aria-label="Footer connect links"
            >
              {footerConfig.connectLinks.map((item) => {
                const iconNode = (
                  <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-zinc-600 transition-colors group-hover:text-zinc-950 dark:text-white/65 dark:group-hover:text-white">
                    {item.icon === 'dot' && (
                      <User className="size-3.5" aria-hidden="true" />
                    )}
                    {item.icon === 'whatsapp' && (
                      <WhatsAppIcon className="size-3.5" />
                    )}
                    {item.icon === 'resume' && (
                      <FileText className="size-3.5" aria-hidden="true" />
                    )}
                    {item.icon === 'contact' && (
                      <Send className="size-3.5" aria-hidden="true" />
                    )}
                  </span>
                );

                const linkClass =
                  'text-foreground/75 hover:text-foreground group inline-flex w-fit items-center gap-2 whitespace-nowrap transition-colors dark:text-white/70 dark:hover:text-white';

                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className={linkClass}
                    >
                      {iconNode}
                      <span className="oaksun-link">{item.label}</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.ariaLabel}
                    className={linkClass}
                  >
                    {iconNode}
                    <span className="oaksun-link">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </Container>

      <SectionDivider className="my-0" />

      {/* Bottom Metadata Row */}
      <Container className="py-4 sm:py-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono text-[11px] text-zinc-500 dark:text-white/45">
          <p className="order-1">
            &copy; {year} {footerConfig.developer}
            <span className="hidden sm:inline">. {footerConfig.copyright}</span>
          </p>

          <p className="order-3 w-full text-zinc-500/90 sm:order-2 sm:w-auto dark:text-white/40">
            {footerConfig.tagline}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="oaksun-link group order-2 inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 sm:order-3 dark:text-white/55 dark:hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp
              className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </Container>

      {/* Interactive SULTAN watermark with cursor-tracking pastel bubble + overshoot pop */}
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-3xl overflow-hidden pt-2 select-none sm:pt-4"
      >
        <svg
          ref={watermarkSvgRef}
          viewBox={`0 0 ${WATERMARK_VIEWBOX_W} ${WATERMARK_VIEWBOX_H}`}
          onMouseEnter={handleWatermarkEnter}
          onMouseMove={handleWatermarkMove}
          onMouseLeave={handleWatermarkLeave}
          className="block h-auto w-full origin-bottom cursor-default text-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1.65,0.55,1)] hover:scale-[1.032] motion-reduce:hover:scale-100 dark:text-white"
          preserveAspectRatio="xMidYMax meet"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
              <stop offset="65%" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </linearGradient>
            <clipPath id={textClipId}>
              <text
                x="384"
                y="166"
                textAnchor="middle"
                textLength="756"
                lengthAdjust="spacingAndGlyphs"
                style={{
                  fontSize: '216px',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                {footerConfig.developer}
              </text>
            </clipPath>
          </defs>

          {/* Base faded watermark */}
          <text
            x="384"
            y="166"
            textAnchor="middle"
            textLength="756"
            lengthAdjust="spacingAndGlyphs"
            fill={`url(#${gradientId})`}
            style={{
              fontSize: '216px',
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            {footerConfig.developer}
          </text>

          {/* Cursor-tracking pastel bubble clipped cleanly inside the letters */}
          <g clipPath={`url(#${textClipId})`} className="pointer-events-none">
            <g
              ref={bubblePosRef}
              style={{ transform: 'translate(384px, 78px)' }}
            >
              <circle
                ref={bubbleCircleRef}
                cx="0"
                cy="0"
                r="100"
                fill={PASTEL_COLORS[0]}
                style={{ transform: 'scale(0)' }}
              />
            </g>
          </g>
        </svg>
      </div>
    </footer>
  );
}
