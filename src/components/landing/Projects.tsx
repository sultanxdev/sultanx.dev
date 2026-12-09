'use client';

import { projects } from '@/config/Projects';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import { StackedProjectShowcase } from '../projects/StackedProjectShowcase';
import { Button } from '../ui/button';

export default function Projects() {
  return (
    <Container id="projects" className="mt-20 scroll-mt-22">
      <StackedProjectShowcase projects={projects.slice(0, 4)} />
      <div className="mt-8 flex justify-center">
        <Button variant="outline" asChild>
          <Link href="/projects">Show all projects</Link>
        </Button>
      </div>
    </Container>
  );
}
