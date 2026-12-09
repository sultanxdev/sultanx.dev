'use client';

import { footerConfig } from '@/config/Footer';
import { heroConfig } from '@/config/Hero';
import { Mail, Send } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import GithubIcon from '../svgs/Github';
import LinkedInIcon from '../svgs/LinkedIn';
import Container from './Container';
import SectionDivider from './SectionDivider';

const connectIcons: Record<string, React.ReactNode> = {
  GitHub: <GithubIcon />,
  LinkedIn: <LinkedInIcon />,
  Email: <Mail className="size-3.5" />,
};

const footerColumns = (
  <>
    <div>
      <h3 className="mb-3.5 text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
        Explore
      </h3>
      <nav
        className="flex flex-col gap-2.5 text-xs font-medium"
        aria-label="Footer explore links"
      >
        <Link
          href="/#top"
          className="text-white/80 transition-colors hover:text-white"
        >
          Home
        </Link>
        <Link
          href="/#projects"
          className="text-white/80 transition-colors hover:text-white"
        >
          Projects
        </Link>
        <Link
          href="/#experience"
          className="text-white/80 transition-colors hover:text-white"
        >
          Experience
        </Link>
        <Link
          href="/#skills"
          className="text-white/80 transition-colors hover:text-white"
        >
          Skills
        </Link>
      </nav>
    </div>

    <div>
      <h3 className="mb-3.5 text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
        Connect
      </h3>
      <nav
        className="flex flex-col gap-2.5 text-xs font-medium"
        aria-label="Footer connect links"
      >
        {footerConfig.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? undefined : '_blank'}
            rel={
              link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'
            }
            className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
          >
            <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-white/75 [&>svg]:size-full">
              {connectIcons[link.label] ?? null}
            </span>
            <span>{link.label}</span>
          </a>
        ))}
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
        >
          <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-white/75">
            <Send className="size-3.5" />
          </span>
          <span>Contact</span>
        </Link>
      </nav>
    </div>
  </>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mb-0 overflow-hidden bg-[#0b0c09] pb-0 text-white">
      <div className="bg-background">
        <SectionDivider className="my-0" />
      </div>

      {/* Mobile Footer: Clean info block followed by scenic backwaters artwork */}
      <div className="sm:hidden">
        <Container className="pt-10 pb-2">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8">
            <div className="col-span-2">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-bold">
                <Image
                  src={heroConfig.avatar}
                  alt={heroConfig.name}
                  width={32}
                  height={32}
                  className="size-8 rounded-md border border-white/15 object-cover"
                />
                <span>
                  {heroConfig.name}
                  <span className="text-emerald-500">.</span>
                </span>
              </div>
              <p className="max-w-[17rem] text-xs leading-5 text-white/75">
                Full-stack &amp; AI engineer. Building scalable web products.
              </p>
              <Link
                href="/resume"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/20 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                View Resume <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>

            {footerColumns}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-4 text-[11px] text-white/70">
            <p>
              &copy; {year} {footerConfig.developer}. {footerConfig.copyright}
            </p>
          </div>
        </Container>

        <div className="relative w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/footer/sultan-backwaters.webp"
            alt="Sultan backwaters footer illustration"
            className="pointer-events-none block h-auto w-full select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[22%] bg-gradient-to-b from-[#0b0c09] via-[#0b0c09]/45 to-transparent"
          />
        </div>
      </div>

      {/* Desktop Footer: Minimal dark footer + subtle watermark */}
      <div className="hidden sm:block">
        <Container className="border-x border-white/[0.08] pt-14 pb-0">
          <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-x-8 gap-y-8 pb-10">
            <div className="col-span-1">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-bold">
                <Image
                  src={heroConfig.avatar}
                  alt={heroConfig.name}
                  width={32}
                  height={32}
                  className="size-8 rounded-md border border-white/15 object-cover"
                />
                <span>
                  {heroConfig.name}
                  <span className="text-emerald-500">.</span>
                </span>
              </div>
              <p className="max-w-[16rem] text-xs leading-5 text-white/65">
                Full-stack &amp; AI engineer. Building scalable web products.
              </p>
              <Link
                href="/resume"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                View Resume <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>

            {footerColumns}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 py-5 text-[11px] text-white/55">
            <p>
              &copy; {year} {footerConfig.developer}. {footerConfig.copyright}
            </p>
          </div>

          {/* Full-width subtle SULTAN watermark with 2px top spacing */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-[2px] w-full pb-2 select-none"
          >
            <svg
              viewBox="0 0 800 132"
              className="block h-auto w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <text
                x="0"
                y="120"
                textLength="800"
                lengthAdjust="spacingAndGlyphs"
                className="fill-white/[0.08] font-black"
                style={{ fontSize: '146px', fontWeight: 900 }}
              >
                SULTAN
              </text>
            </svg>
          </div>
        </Container>
      </div>
    </footer>
  );
}
