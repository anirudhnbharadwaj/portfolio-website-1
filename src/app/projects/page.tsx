import type { Metadata } from 'next';

import { Section } from '@/components/ui/Primitives';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Segmentation, histopathology, foundation model adaptation, and classical image processing written from scratch. Every result and image comes from the linked repository.',
};

export default function ProjectsPage() {
  return (
    <Section
      eyebrow="Projects"
      as="h1"
      title="Things I built along the way"
      lead="Course work, challenge entries and implementations written from scratch. Every number below comes from the logs or report committed in the linked repository, and every image is output from that project."
    >
      <ProjectsClient />
    </Section>
  );
}
