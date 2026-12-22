/**
 * Recent milestones, newest month first. Dates are the date of the event itself, and
 * anything still in progress is described as in progress.
 */

export type NewsType = {
  date: string;
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
};

export const news: NewsType[] = [
  {
    date: 'December 2026',
    title: 'Registration study submitted to IPMI 2027',
    body: 'Disentangling the Drivers of Learned Deformable Medical Image Registration is under review. INR-Flow, the model at its center, wins 105 of 115 cases against the strongest of eight retrained baselines.',
    href: '/work#inr-flow',
    linkLabel: 'Read the study',
  },
  {
    date: 'December 11, 2026',
    title: 'Graduated from UCF',
    body: 'M.S. in Computer Vision, University of Central Florida, with a GPA of 3.875 out of 4.00.',
    href: '/notes/graduated',
    linkLabel: 'Two years in review',
  },
  {
    date: 'December 2026',
    title: 'BALM released',
    body: 'Boundary-aware token merging for a frozen DINOv3 encoder. It matches the full model on brain tumor segmentation with 100 of 225 tokens, at 1.45 times the speed.',
    href: '/projects/balm',
    linkLabel: 'See the results',
  },
  {
    date: 'December 2026',
    title: 'Identity certification for enhanced MRI',
    body: 'A way to certify which detail in a generated scan belongs to the patient, demonstrated on real paired 64 mT and 3 T data and 209 IXI brains.',
    href: '/projects/identity-certified-mri',
    linkLabel: 'How it works',
  },
  {
    date: 'Fall 2026',
    title: 'Taught Robot Vision',
    body: 'Graduate teaching assistant for CAP 4453, the undergraduate computer vision course at UCF.',
    href: '/about#experience',
    linkLabel: 'Experience',
  },
  {
    date: 'May 2026',
    title: 'VISTA on arXiv, CVPR 2026 PVUW Workshop',
    body: 'An interaction-aware benchmark of about 12,000 video and query pairs, evaluated on 11 vision-language models.',
    href: 'https://arxiv.org/abs/2605.01391',
    linkLabel: 'arXiv 2605.01391',
  },
];
