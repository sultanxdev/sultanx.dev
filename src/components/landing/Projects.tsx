'use client';

import { projects } from '@/config/Projects';
import React from 'react';

import BubbleButton from '../common/BubbleButton';
import Container from '../common/Container';
import { StackedProjectShowcase } from '../projects/StackedProjectShowcase';

export default function Projects() {
  return (
    <Container id="projects" className="mt-20 scroll-mt-22">
      <StackedProjectShowcase projects={projects.slice(0, 4)} />
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <BubbleButton
          href="/projects"
          variant="outline"
          className="h-9 px-4 py-2 text-sm font-medium"
        >
          Show all projects
        </BubbleButton>
        <BubbleButton
          href="/contact"
          variant="primary"
          className="h-9 px-4 py-2 text-sm font-medium"
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-500 transition-colors duration-300 group-hover/bubble:bg-zinc-950"
          />
          <span>Hire Me</span>
        </BubbleButton>
      </div>
    </Container>
  );
}
