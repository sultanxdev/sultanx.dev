import SectionDivider from '@/components/common/SectionDivider';
import About from '@/components/landing/About';
//import Blog from '@/components/landing/Blog';
import CTA from '@/components/landing/CTA';
import Experience from '@/components/landing/Experience';
import Github from '@/components/landing/Github';
import Hero from '@/components/landing/Hero';
import Work from '@/components/landing/Projects';
import Skills from '@/components/landing/Skills';
import React from 'react';

export default function page() {
  return (
    <main className="min-h-screen overflow-x-clip py-12 sm:py-16">
      <Hero />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Work />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Github />
      <SectionDivider />
      {/* <Blog /> */}
      <About />
      <SectionDivider />
      <CTA />
    </main>
  );
}
