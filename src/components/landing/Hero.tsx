'use client';

import { heroConfig, skillComponents, socialLinks } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import BubbleButton from '../common/BubbleButton';
import Container from '../common/Container';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import AsciiPortrait from './AsciiPortrait';

export default function Hero() {
  const { name, heading, title, availability, status, avatar, bio, skills } =
    heroConfig;

  return (
    <Container className="pt-1 sm:pt-4">
      <div className="pb-2 sm:pb-4">
        <div className="grid grid-cols-[116px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-3.5 text-left sm:flex sm:flex-row sm:items-start sm:gap-8">
          {/* Left track on sm+ (Portrait + Actions); CSS contents on mobile for custom grid flow */}
          <div className="contents sm:flex sm:w-[196px] sm:shrink-0 sm:flex-col sm:gap-2">
            <AsciiPortrait
              src={avatar}
              alt={name}
              priority
              sizes="(max-width: 639px) 116px, 196px"
              className="col-start-1 row-start-2 size-[116px] rounded-[14px] border-[1.5px] border-black/15 shadow-md sm:size-[196px] dark:border-white/15"
            />

            <div className="col-span-2 row-start-4 flex w-full flex-col items-stretch gap-2">
              <div
                aria-label="Social links"
                className="flex w-full items-center justify-between gap-1 rounded-lg border border-black/10 bg-black/[0.02] px-2.5 py-1.5 sm:px-2 dark:border-white/10 dark:bg-white/[0.03]"
              >
                {socialLinks.map((link) => (
                  <Tooltip key={link.name} delayDuration={0}>
                    <TooltipTrigger asChild>
                      <Link
                        href={link.href}
                        target={
                          link.href.startsWith('mailto:') ? undefined : '_blank'
                        }
                        aria-label={link.name}
                        className="inline-flex h-9 flex-1 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-black/5 hover:text-zinc-950 sm:h-8 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        <span className="inline-flex size-[18px] items-center justify-center [&>svg]:size-full">
                          {link.icon}
                        </span>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{link.name}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>

              <BubbleButton
                href="/contact"
                variant="primary"
                className="w-full gap-2 px-4 py-2.5 text-[0.85rem] font-semibold sm:px-3.5 sm:py-2"
              >
                <span>Get in touch</span>
                <span aria-hidden="true">&rarr;</span>
              </BubbleButton>
            </div>
          </div>

          {/* Right column on sm+; places Badge on row 1, Identity beside Portrait on row 2, Body on row 3 on mobile */}
          <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col sm:justify-start">
            <span className="col-span-2 row-start-1 mb-0 inline-flex items-center gap-1.5 justify-self-start rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-emerald-700 sm:mb-3 sm:self-start sm:px-3 dark:text-emerald-400">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              {availability}
            </span>

            <div className="col-start-2 row-start-2 flex min-w-0 flex-col items-start">
              <h1 className="text-foreground text-[clamp(1.38rem,5.5vw,1.72rem)] leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-[2.45rem] sm:leading-[1.06]">
                {heading}
              </h1>

              <div className="mt-1.5 flex w-full min-w-0 flex-col items-start gap-1.5 sm:mt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                <strong className="text-foreground text-[clamp(0.7rem,3.18vw,0.9rem)] leading-tight font-semibold tracking-[-0.02em] whitespace-nowrap sm:text-[0.95rem] sm:tracking-normal">
                  {title}
                </strong>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-green-500/25 bg-green-500/10 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-green-700 sm:text-xs dark:text-green-400">
                  <span className="size-1.5 animate-pulse rounded-full bg-green-500" />
                  {status}
                </span>
              </div>
            </div>

            <div className="col-span-2 row-start-3 min-w-0 sm:mt-3.5">
              <p className="text-[0.92rem] leading-[1.6] text-zinc-600 sm:text-[0.95rem] sm:leading-[1.65] dark:text-zinc-300/85">
                {bio}
              </p>

              <div className="mt-4 w-full sm:mt-4.5" aria-label="Core technologies">
                <p className="text-muted-foreground text-xs font-bold tracking-wider uppercase">
                  Core Technologies
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-1.5">
                  {skills.map((skill) => {
                    const SkillComponent =
                      skillComponents[
                      skill.component as keyof typeof skillComponents
                      ];
                    const isCloudflare = skill.name === 'Cloudflare';
                    const isLiveKit = skill.name === 'LiveKit / WebRTC';
                    return (
                      <Link
                        key={skill.name}
                        href={skill.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`skill-inner-shadow ${isCloudflare ? 'hidden sm:inline-flex' : 'inline-flex'} h-9 min-w-0 items-center justify-center gap-1.5 rounded-md border border-black/10 bg-black/[0.02] px-2 py-1.5 text-[11px] leading-none font-semibold whitespace-nowrap text-neutral-800 transition-transform duration-150 hover:-translate-y-0.5 sm:h-auto sm:shrink-0 sm:justify-start sm:px-2.5 sm:py-1 sm:text-xs dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-200`}
                      >
                        {SkillComponent && (
                          <span className="inline-flex size-3.5 shrink-0 items-center justify-center [&>svg]:size-full">
                            <SkillComponent />
                          </span>
                        )}
                        {isLiveKit ? (
                          <>
                            <span className="truncate sm:hidden">LiveKit</span>
                            <span className="hidden sm:inline">
                              {skill.name}
                            </span>
                          </>
                        ) : (
                          <span className="truncate">{skill.name}</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
