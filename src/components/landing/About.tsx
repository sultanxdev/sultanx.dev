'use client';

import { about } from '@/config/About';
import { heroConfig, socialLinks } from '@/config/Hero';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import AsciiPortrait from './AsciiPortrait';

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  const revealTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <Container id="about" className="mt-10 scroll-mt-24 sm:mt-14">
      <SectionHeading subHeading={about.eyebrow} heading={about.heading} />

      {/* Main Two-Column Identity & Introduction */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={revealTransition}
        className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[210px_minmax(0,1fr)] md:items-start md:gap-9"
      >
        {/* Left Column — Personal Identity */}
        <div className="flex flex-col gap-2.5">
          <AsciiPortrait
            src={heroConfig.avatar}
            alt={about.name}
            sizes="(max-width: 767px) 100vw, 210px"
            className="border-border aspect-[16/10] w-full rounded-xl border md:aspect-square md:h-[210px] md:w-[210px] dark:border-white/12"
          />

          <div
            aria-label="Social links"
            className="border-border flex w-full items-center justify-around gap-1 rounded-lg border bg-zinc-50 px-2.5 py-1.5 md:justify-between dark:border-white/[0.08] dark:bg-[#111113]"
          >
            {socialLinks.map((link) => {
              const isMail = link.href.startsWith('mailto:');
              return (
                <Tooltip key={link.name} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Link
                      href={link.href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      aria-label={link.name}
                      className="text-muted-foreground hover:text-foreground inline-flex size-8 items-center justify-center rounded-md transition-colors hover:bg-black/5 dark:hover:bg-white/[0.06]"
                    >
                      <span className="size-3.5">{link.icon}</span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">{link.name}</TooltipContent>
                </Tooltip>
              );
            })}
          </div>

          <p className="text-muted-foreground text-center font-mono text-[10.5px] font-medium tracking-[0.14em] uppercase">
            {about.location}
          </p>
        </div>

        {/* Right Column — Introduction & Parsona */}
        <div className="flex min-w-0 flex-col gap-5">
          <div className="space-y-2.5">
            <div>
              <h3 className="text-foreground text-xl font-bold tracking-tight sm:text-2xl">
                {about.name}
              </h3>
              <p className="text-muted-foreground mt-0.5 text-sm font-medium">
                {about.role} &middot; {about.company}
              </p>
            </div>

            <p className="text-muted-foreground max-w-[60ch] text-[0.94rem] leading-relaxed">
              {about.description}
            </p>
          </div>

          {/* Currently Building — Parsona */}
          <div className="border-border flex flex-col justify-between gap-4 rounded-xl border bg-zinc-50 p-4 sm:flex-row sm:items-center dark:border-white/[0.08] dark:bg-[#111113]">
            <div className="flex min-w-0 items-start gap-3.5">
              <div className="border-border relative mt-0.5 size-10 shrink-0 overflow-hidden rounded-lg border bg-white p-1.5 dark:border-white/10 dark:bg-[#18181b]">
                <Image
                  src={about.parsona.logo}
                  alt="Parsona logo"
                  width={40}
                  height={40}
                  className="size-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-emerald-600 uppercase dark:text-emerald-400">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-emerald-500"
                  />
                  {about.parsona.label}
                </span>
                <p className="text-foreground mt-1 text-xs font-semibold">
                  {about.parsona.role}
                </p>
                <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                  {about.parsona.description}
                </p>
              </div>
            </div>

            <a
              href={about.parsona.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border text-foreground hover:bg-accent inline-flex w-full shrink-0 items-center justify-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors sm:w-fit dark:border-white/12"
            >
              <span>{about.parsona.websiteLabel}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Engineering Philosophy — Full-Width Prominent Section */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={revealTransition}
        className="border-border mt-10 rounded-2xl border bg-zinc-50 p-5 sm:mt-12 sm:p-7 dark:border-white/[0.08] dark:bg-[#111113]"
      >
        <div className="max-w-2xl">
          <p className="text-muted-foreground font-mono text-[11px] font-semibold tracking-[0.16em] uppercase">
            {about.philosophy.eyebrow}
          </p>
          <h3 className="text-foreground mt-1.5 text-xl font-bold tracking-tight uppercase sm:text-2xl">
            {about.philosophy.heading}
          </h3>
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            {about.philosophy.description}
          </p>
        </div>

        {/* Six Principles: 3x2 Desktop, 2-col Tablet, 1-col Mobile */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {about.principles.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1] as const,
                    }
              }
              className="border-border bg-background/80 flex h-full flex-col rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/35 motion-reduce:hover:translate-y-0 dark:border-white/[0.08] dark:bg-[#0b0b0d] dark:hover:border-emerald-400/35"
            >
              <span className="font-mono text-sm font-bold tracking-wider text-emerald-600 tabular-nums dark:text-emerald-400">
                {item.number}
              </span>
              <h4 className="text-foreground mt-2 text-xs font-bold tracking-[0.06em] uppercase sm:text-[13px]">
                {item.title}
              </h4>
              <p className="text-foreground/75 mt-1.5 text-xs leading-relaxed dark:text-zinc-300/85">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* My Building Loop */}
        <div className="border-border/80 mt-6 border-t pt-5 dark:border-white/[0.08]">
          <p className="text-muted-foreground font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase">
            {about.buildingLoop.label}
          </p>
          <div
            aria-label="My building loop"
            className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase sm:gap-2"
          >
            {about.buildingLoop.steps.map((step, idx) => (
              <React.Fragment key={step}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="text-emerald-600/80 dark:text-emerald-400/80"
                  >
                    &rarr;
                  </span>
                )}
                <span className="border-border/80 bg-background/70 text-foreground/90 rounded-md border px-2 py-0.5 dark:border-white/[0.08] dark:bg-[#0b0b0d]">
                  {step}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
