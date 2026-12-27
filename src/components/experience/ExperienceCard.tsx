import { type Experience } from '@/config/Experience';
import { cn } from '@/lib/utils';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import React from 'react';

import Skill from '../common/Skill';
import Github from '../svgs/Github';
import LinkedIn from '../svgs/LinkedIn';
import Website from '../svgs/Website';
import X from '../svgs/X';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';

interface ExperienceCardProps {
  experience: Experience;
}

const parseDescription = (text: string): string => {
  return text.replace(
    /\*(.*?)\*/g,
    '<strong class="font-semibold text-foreground">$1</strong>',
  );
};

export function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Company Header */}
      <div className="flex flex-col gap-2 md:flex-row md:justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {experience.imageDark ? (
            <div className="border-border relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-2.5 dark:border-white/15 dark:bg-[#0b0b0d]">
              <Image
                src={experience.image}
                alt={experience.company}
                width={48}
                height={48}
                className="block size-full object-contain dark:hidden"
              />
              <Image
                src={experience.imageDark}
                alt={experience.company}
                width={48}
                height={48}
                className="hidden size-full object-contain dark:block"
              />
            </div>
          ) : (
            <Image
              src={experience.image}
              alt={experience.company}
              width={100}
              height={100}
              className="size-12 rounded-md"
            />
          )}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h3
                className={cn(
                  'text-lg font-bold',
                  experience.isBlur ? 'blur-[5px]' : 'blur-none',
                )}
              >
                {experience.company}
              </h3>
              {experience.website && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={experience.website}
                      target="_blank"
                      className="size-4 text-neutral-500"
                    >
                      <Website />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>Visit Website</TooltipContent>
                </Tooltip>
              )}
              {experience.x && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={experience.x}
                      target="_blank"
                      className="size-4 text-neutral-500"
                    >
                      <X />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>Follow on X</TooltipContent>
                </Tooltip>
              )}
              {experience.linkedin && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={experience.linkedin}
                      target="_blank"
                      className="size-4 text-neutral-500"
                    >
                      <LinkedIn />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>Connect on LinkedIn</TooltipContent>
                </Tooltip>
              )}
              {experience.github && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={experience.github}
                      target="_blank"
                      className="size-4 text-neutral-500"
                    >
                      <Github />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>View GitHub</TooltipContent>
                </Tooltip>
              )}
              {experience.isCurrent && (
                <div className="flex items-center gap-1 rounded-md border-green-300 bg-green-500/10 px-2 py-1 text-xs">
                  <div className="size-2 animate-pulse rounded-full bg-green-500"></div>
                  Working
                </div>
              )}
            </div>
            <p>{experience.position}</p>
          </div>
        </div>
        {/* Right Side */}
        <div className="text-secondary flex flex-col md:text-right">
          <p>
            {experience.startDate} -{' '}
            {experience.isCurrent ? 'Present' : experience.endDate}
          </p>
          <p>{experience.location}</p>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="pt-2">
        <h4 className="text-muted-foreground mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="bg-muted-foreground/50 inline-block h-px w-3"
          />
          Technology Stack
        </h4>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {experience.technologies.map((technology, techIndex: number) => (
            <Skill
              key={techIndex}
              name={technology.name}
              href={technology.href}
            >
              {technology.icon}
            </Skill>
          ))}
        </div>
      </div>

      <div className="border-border/70 border-t dark:border-white/[0.08]" />

      {/* Engineering Contributions */}
      <div>
        <h4 className="text-muted-foreground mb-3.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
          <span
            aria-hidden="true"
            className="bg-muted-foreground/50 inline-block h-px w-3"
          />
          Engineering Contributions
        </h4>
        <ul className="space-y-3">
          {experience.description.map(
            (description: string, descIndex: number) => (
              <li key={descIndex} className="relative pl-5">
                <span
                  aria-hidden="true"
                  className="bg-foreground/80 absolute top-2 left-0 size-1.5 rounded-full"
                />
                <span
                  aria-hidden="true"
                  className="bg-border/80 absolute top-4 bottom-0 left-[2.5px] w-px dark:bg-white/10"
                />
                <p
                  className="text-muted-foreground text-[13.5px] leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: parseDescription(description),
                  }}
                />
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}
