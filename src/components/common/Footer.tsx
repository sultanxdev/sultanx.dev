'use client';

import { footerConfig } from '@/config/Footer';
import { heroConfig } from '@/config/Hero';
import { ArrowUp, ArrowUpRight, Mail, Send } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React, { useId } from 'react';

import GithubIcon from '../svgs/Github';
import LinkedInIcon from '../svgs/LinkedIn';
import BubbleButton from './BubbleButton';
import Container from './Container';
import SectionDivider from './SectionDivider';

const connectIcons: Record<string, React.ReactNode> = {
  GitHub: <GithubIcon />,
  LinkedIn: <LinkedInIcon />,
  Email: <Mail className="size-3.5" />,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const gradientId = useId();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background text-foreground relative mb-0 pb-0 dark:bg-[#0b0c09] dark:text-white">
      <SectionDivider className="my-0" />

      {/* Main 3-column footer content */}
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1.6fr_0.85fr_0.9fr]">
          {/* Brand & Actions */}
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

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <BubbleButton
                href="/contact"
                variant="primary"
                className="px-3.5 py-2 text-xs font-semibold"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-emerald-500 transition-colors duration-300 group-hover/bubble:bg-zinc-950"
                />
                <span>Hire Me</span>
              </BubbleButton>

              <BubbleButton
                href="/resume"
                variant="outline"
                className="px-3.5 py-2 text-xs font-semibold"
              >
                <span>View Resume</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover/bubble:translate-x-0.5 group-hover/bubble:-translate-y-0.5"
                  aria-hidden="true"
                />
              </BubbleButton>
            </div>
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

          {/* Connect Column */}
          <div>
            <h3 className="text-muted-foreground mb-4 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase dark:text-white/45">
              Connect
            </h3>
            <nav
              className="flex flex-col gap-2.5 text-[13px] font-medium"
              aria-label="Footer connect links"
            >
              {footerConfig.links.map((link) => {
                const isMail = link.href.startsWith('mailto');
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="text-foreground/75 hover:text-foreground group inline-flex w-fit items-center gap-2 transition-colors dark:text-white/70 dark:hover:text-white"
                  >
                    <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-zinc-600 transition-colors group-hover:text-zinc-950 dark:text-white/65 dark:group-hover:text-white [&>svg]:size-full">
                      {connectIcons[link.label] ?? null}
                    </span>
                    <span className="oaksun-link">{link.label}</span>
                  </a>
                );
              })}
              <Link
                href="/contact"
                className="text-foreground/75 hover:text-foreground group inline-flex w-fit items-center gap-2 transition-colors dark:text-white/70 dark:hover:text-white"
              >
                <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-zinc-600 transition-colors group-hover:text-zinc-950 dark:text-white/65 dark:group-hover:text-white">
                  <Send className="size-3.5" />
                </span>
                <span className="oaksun-link">Contact</span>
              </Link>
            </nav>
          </div>
        </div>
      </Container>

      <SectionDivider className="my-0" />

      {/* Bottom Metadata Row */}
      <Container className="py-5">
        <div className="flex flex-col items-start justify-between gap-2.5 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:gap-4 dark:text-white/45">
          <p>
            &copy; {year} {footerConfig.developer}. {footerConfig.copyright}
          </p>

          <p className="text-zinc-500/90 dark:text-white/40">
            {footerConfig.tagline}
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="oaksun-link group inline-flex cursor-pointer items-center gap-1 text-zinc-600 transition-colors hover:text-zinc-950 dark:text-white/55 dark:hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp
              className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </Container>

      {/* Edge-to-edge bold uppercase SULTAN watermark inside vertical rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto w-full max-w-3xl overflow-hidden pt-2 select-none sm:pt-4"
      >
        <svg
          viewBox="0 0 768 156"
          className="block h-auto w-full text-zinc-900 dark:text-white"
          preserveAspectRatio="xMidYMax meet"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
              <stop offset="65%" stopColor="currentColor" stopOpacity="0.08" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </linearGradient>
          </defs>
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
        </svg>
      </div>
    </footer>
  );
}
