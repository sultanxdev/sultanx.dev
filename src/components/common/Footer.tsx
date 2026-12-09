'use client';

import { footerConfig } from '@/config/Footer';
import { heroConfig } from '@/config/Hero';
import { Mail } from 'lucide-react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import Container from './Container';
import SectionDivider from './SectionDivider';

const footerColumns = (
  <>
    <div>
      <h3 className="mb-3.5 text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
        Menu
      </h3>
      <nav
        className="flex flex-col gap-2.5 text-xs font-medium"
        aria-label="Footer menu"
      >
        <Link
          href="/#top"
          className="text-white/80 transition-colors hover:text-white"
        >
          Home
        </Link>
        <Link
          href="/#experience"
          className="text-white/80 transition-colors hover:text-white"
        >
          Experience
        </Link>
        <Link
          href="/#projects"
          className="text-white/80 transition-colors hover:text-white"
        >
          Projects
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
        Navigation
      </h3>
      <nav
        className="flex flex-col gap-2.5 text-xs font-medium"
        aria-label="Footer navigation"
      >
        {footerConfig.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? undefined : '_blank'}
            rel={
              link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'
            }
            className="text-white/80 transition-colors hover:text-white"
          >
            {link.label}
          </a>
        ))}
        <Link
          href="/contact"
          className="text-white/80 transition-colors hover:text-white"
        >
          Contact
        </Link>
        <Link
          href="/#about"
          className="text-white/80 transition-colors hover:text-white"
        >
          About
        </Link>
      </nav>
    </div>

    <div>
      <h3 className="mb-3.5 text-[10px] font-semibold tracking-[0.18em] text-white/55 uppercase">
        More
      </h3>
      <nav
        className="flex flex-col gap-2.5 text-xs font-medium"
        aria-label="More footer links"
      >
        <Link
          href="/blog"
          className="text-white/80 transition-colors hover:text-white"
        >
          Blog
        </Link>
        <Link
          href="/work-experience"
          className="text-white/80 transition-colors hover:text-white"
        >
          Work experience
        </Link>
        <Link
          href="/journey"
          className="text-white/80 transition-colors hover:text-white"
        >
          Journey
        </Link>
        <Link
          href="/setup"
          className="text-white/80 transition-colors hover:text-white"
        >
          Setup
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
          <div className="grid grid-cols-3 gap-x-4 gap-y-8">
            <div className="col-span-3">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-bold">
                <Image
                  src={heroConfig.avatar}
                  alt={heroConfig.name}
                  width={32}
                  height={32}
                  className="size-8 rounded-md border border-white/15 object-cover"
                />
                {heroConfig.name}
              </div>
              <p className="max-w-[17rem] text-xs leading-5 text-white/75">
                Full-stack and AI engineer building scalable web applications
                and reliable AI-powered products.
              </p>
              <Link
                href="/resume"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/20 bg-white px-3 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                View resume <span aria-hidden="true">&#8599;</span>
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
          <div className="grid grid-cols-[1.35fr_1fr_1fr_1fr] gap-x-8 gap-y-8 pb-10">
            <div className="col-span-1">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-bold">
                <Image
                  src={heroConfig.avatar}
                  alt={heroConfig.name}
                  width={32}
                  height={32}
                  className="size-8 rounded-md border border-white/15 object-cover"
                />
                {heroConfig.name}
              </div>
              <p className="text-xs leading-5 text-white/65">
                Full-stack &amp; AI engineer. Building scalable web products.
              </p>
              <div className="mt-4 flex flex-col gap-2 text-xs text-white/65">
                <a
                  href="mailto:sultanalamdev@gmail.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="size-3.5 shrink-0 text-white/50" />
                  <span>sultanalamdev@gmail.com</span>
                </a>
              </div>
              <Link
                href="/resume"
                className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                View resume <span aria-hidden="true">&#8599;</span>
              </Link>
            </div>

            {footerColumns}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 py-5 text-[11px] text-white/55">
            <p>
              &copy; {year} {footerConfig.developer}. {footerConfig.copyright}
            </p>
          </div>

          {/* Oversized subtle watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-2 flex justify-center overflow-hidden select-none"
          >
            <span className="-mb-[0.18em] text-[8.5rem] leading-[0.8] font-black tracking-[-0.04em] text-white/[0.06] md:text-[10.5rem]">
              SULTAN
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
