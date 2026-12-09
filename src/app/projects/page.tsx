import Container from '@/components/common/Container';
import SectionDivider from '@/components/common/SectionDivider';
import { StackedProjectShowcase } from '@/components/projects/StackedProjectShowcase';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { projects } from '@/config/Projects';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...getMetadata('/projects'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-x-clip py-12 sm:py-16">
      <Container>
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Projects
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            My projects and work across different technologies and domains.
          </p>
        </div>
      </Container>

      <SectionDivider className="my-10 sm:my-14" />

      <Container>
        <StackedProjectShowcase
          projects={projects}
          subHeading="Portfolio"
          heading={`All Projects (${projects.length})`}
        />
      </Container>
    </main>
  );
}
