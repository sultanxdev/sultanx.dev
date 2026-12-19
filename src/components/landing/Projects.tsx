'use client';

import { projects } from '@/config/Projects';
import React from 'react';

import BubbleButton from '../common/BubbleButton';
import Container from '../common/Container';
import { StackedProjectShowcase } from '../projects/StackedProjectShowcase';

export default function Projects() {
  return (
    <Container id="projects" className="mt-20 scroll-mt-22">
      <StackedProjectShowcase projects={projects} />
      <div className="mt-8 flex justify-center">
        <BubbleButton
          href="/projects"
          variant="outline"
          className="h-9 px-4 py-2 text-sm font-medium"
        >
          Show all projects
        </BubbleButton>
      </div>
    </Container>
  );
}
