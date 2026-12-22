import type { Metadata } from 'next';

import { Section } from '@/components/ui/Primitives';
import { researchSectionMeta } from '@/lib/content/research';
import WorkClient from './WorkClient';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'INR-Flow and a controlled study of what drives learned image registration, under review at IPMI 2027, and the VISTA benchmark for vision language models, CVPR 2026 Workshop.',
};

export default function WorkPage() {
  return (
    <>
      <Section
        eyebrow="Work"
        as="h1"
        title={researchSectionMeta.title}
        lead={researchSectionMeta.subtitle}
        className="pb-0"
      />
      <WorkClient />
    </>
  );
}
