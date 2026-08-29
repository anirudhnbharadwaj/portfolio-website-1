/**
 * Rich content model for research work, projects and written notes.
 * Everything here is authored by hand from verified results.
 */

export type FigureType = {
  src: string;
  caption: string;
  alt: string;
};

export type MetricType = {
  label: string;
  value: string;
  detail?: string;
  /** highlight renders the metric in the accent colour */
  highlight?: boolean;
};

export type LinkType = {
  label: string;
  url: string;
  kind: 'repo' | 'paper' | 'dataset' | 'external' | 'note';
};

export type ResearchStatus =
  | 'Under review'
  | 'In preparation'
  | 'Published'
  | 'Workshop paper'
  | 'Course project'
  | 'Industry';

export type ResearchType = {
  id: string;
  /** short name used in nav and cards */
  name: string;
  /** full title as it appears on the paper */
  title: string;
  venue: string;
  status: ResearchStatus;
  year: string;
  /** one sentence that a non specialist can follow */
  oneLiner: string;
  /** the hook shown on the carousel card */
  summary: string;
  cover: string;
  tags: string[];
  metrics: MetricType[];
  /** long form sections shown when a card is expanded */
  problem: string[];
  approach: string[];
  findings: string[];
  /** the honest part: what did not work, what was retracted, what was cut */
  honesty?: string[];
  learnings: string[];
  figures: FigureType[];
  /** figure src shown beside the approach, if one belongs there */
  approachFigure?: string;
  /**
   * Evidence for each finding, aligned to `findings` by index. A null means the
   * claim stands on the numbers in the sentence and needs no picture. Figures
   * named here are not repeated in the closing grid.
   */
  findingFigures?: (string | null)[];
  links: LinkType[];
  /** shown as a pill on the card */
  role?: string;
};

export type ProjectDetailType = {
  id: string;
  name: string;
  blurb: string;
  year: string;
  context: string;
  tags: string[];
  problem: string;
  approach: string;
  outcome: string;
  learning: string;
  metrics?: MetricType[];
  links: LinkType[];
  /** cover art, always produced by this project and never borrowed */
  cover?: string;
  /** further output from the same repository */
  gallery?: FigureType[];
  /** grouping used by the projects page filter */
  family: 'medical' | 'vision' | 'signals';
};

export type NoteType = {
  id: string;
  title: string;
  /** a short deck that sells the read */
  hook: string;
  date: string;
  readingTime: string;
  tags: string[];
  /** paragraphs; a leading '> ' marks a pull quote, a leading '## ' marks a heading */
  body: string[];
  /** set when the piece lives somewhere else and the card should link out */
  externalUrl?: string;
  externalLabel?: string;
};
