import type { Metadata } from 'next';

import { Section } from '@/components/ui/Primitives';
import { researchSectionMeta } from '@/lib/content/research';
import WorkClient from './WorkClient';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Continuous diffeomorphic registration, anisotropy and topology, and the VISTA benchmark. Full accounts including the results that went against the hypothesis.',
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
