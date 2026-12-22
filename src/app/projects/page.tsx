import type { Metadata } from 'next';

import { Section } from '@/components/ui/Primitives';
import ProjectsClient from './ProjectsClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'BALM token merging for DINOv3, identity certified MRI enhancement, segmentation, histopathology, foundation model adaptation, and classical image processing written from scratch.',
};

export default function ProjectsPage() {
  return (
    <Section
      eyebrow="Projects"
      as="h1"
      title="Things I built"
      lead="Research projects, challenge entries and implementations written from scratch. Every number comes from the logs or report of the project, and every image is output that project produced."
    >
      <ProjectsClient />
    </Section>
  );
}
