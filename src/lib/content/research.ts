import { ResearchType } from '@/lib/types/research';

/**
 * Every number here is checked against the tables and the wording of the
 * submitted manuscripts. Atlas scores are direction matched: every method is
 * scored atlas to subject, by the same code and on the same labels.
 */

export const research: ResearchType[] = [
  {
    id: 'inr-flow',
    name: 'INR-Flow',
    title: 'Disentangling the Drivers of Learned Deformable Medical Image Registration',
    venue: 'IPMI 2027',
    status: 'Under review',
    year: '2026',
    role: 'First author',
    oneLiner:
      'INR-Flow registers 3D brain MRI more accurately than the strongest of eight retrained baselines with 12 percent of its parameters. A controlled study across five networks then shows exactly where that accuracy comes from.',
    summary:
      'A 5.5-million-parameter registration model that wins 105 of 115 cases against the strongest baseline, and an exact decomposition of what a network contributes and what its training setup contributes.',
    cover: '/images/figures/ipmi-backbones-one-objective.webp',
    tags: [
      'Deformable registration',
      'Diffeomorphic velocity fields',
      'Implicit neural representations',
      'Controlled comparison',
      'Domain shift',
      'PyTorch',
      'H100',
    ],
    metrics: [
      { label: 'IXI atlas Dice', value: '0.761', detail: 'strongest retrained baseline 0.751', highlight: true },
      { label: 'Cases won', value: '105 / 115', detail: 'against TransMorph-bspl, p < 1e-20', highlight: true },
      { label: 'Boundary, HD95', value: '1.81 mm', detail: 'against 2.01 mm' },
      { label: 'Parameters', value: '5.5M', detail: 'against 46.8M', highlight: true },
      { label: 'Zero-shot, OASIS', value: '188 / 197', detail: 'pairs ahead of the matched U-Net' },
      { label: 'Folded voxels', value: '<0.001%', detail: 'IXI atlas registration' },
    ],
    problem: [
      'Given two scans of different people, deformable registration finds the smooth spatial map that carries one onto the other. With that map you can compare anatomy across a population, build an atlas, follow a disease over years, or move a hand-drawn segmentation onto a scan that has none.',
      'Learned methods compute the map in a single forward pass, and each new one usually arrives with a new network, a new objective, a new deformation model and a new training schedule at the same time. When the score improves, all four have changed, so the improvement cannot be assigned to any one of them.',
      'The question is which of those choices produces the accuracy, and whether the answer still holds on scans from a cohort the model has never seen.',
    ],
    approach: [
      '**The model.** INR-Flow encodes both images with a shared CNN, builds a coarse-to-fine correlation pyramid, and decodes a stationary velocity field with a feature-modulated SIREN. Scaling and squaring integrates the velocity into the deformation. It trains without labels at full resolution, 160 by 192 by 224 voxels.',
      '**The controlled study.** Five backbones from 0.27 to 46.8 million parameters share one objective, one deformation model, one dataset split and one schedule: the INR, a U-Net with the same input and output, TransMorph, VoxelMorph and ViT-V-Net. Eight established baselines are retrained with their own published objectives and scored by the same code.',
      '**The refinement test.** Each trained network is then refined per case under one fixed objective, so the backbone enters only through its starting point. What survives refinement belongs to the backbone. What disappears was the cost of predicting in a single pass.',
      '**The settings.** Atlas and subject-to-subject registration on IXI, zero-shot transfer to 394 OASIS scans, and abdominal MR and CT from CHAOS, with 28 ablations evaluated in-domain and on the unseen cohort. Every contrast is an exact paired test with Holm correction, read against a measured reference spread.',
    ],
    approachFigure: '/images/figures/architecture.webp',
    findingFigures: [
      '/images/figures/ipmi-backbones-one-objective.webp',
      '/images/figures/ipmi-objective-vs-architecture.webp',
      '/images/figures/ipmi-refinement.webp',
      null,
      '/images/figures/ipmi-ablation-transfer.webp',
      null,
    ],
    findings: [
      '**INR-Flow leads every retrained baseline on IXI atlas registration.** It reaches 0.761 Dice and 1.81 mm HD95, ahead of TransMorph-bspl at 0.751 and 2.01 mm, on 105 of 115 cases and with 12 percent of the parameters.',
      '**The training setup sets the accuracy.** With the shared setup, five backbones whose sizes differ 170 fold all land between 0.756 and 0.764 Dice, and all of them pass the strongest baseline. The same setup lifts three established architectures by 0.021 to 0.082 Dice with no change to the networks, and takes folding from about 1.6 percent of voxels to below 0.001 percent.',
      '**The backbone acts as an initialization.** Per-case refinement removes 74 to 78 percent of the Dice spread between backbones and leaves at most 0.0015 Dice in every contrast. The overlap between their registered label maps rises from between 0.87 and 0.89 to 0.96.',
      '**INR-Flow transfers.** Moved to OASIS with no retraining, it leads the matched U-Net by 0.014 Dice, on 188 of 197 independent pairs.',
      '**Conclusions depend on the cohort, and the study measures how.** Two of 28 ablation verdicts reverse between the training cohort and the unseen one, both beyond twice the reference spread.',
      '**Two exact statements hold it together.** Proposition 1 separates the folding a deformation model allows from the folding a voxel grid introduces. Proposition 2, which is new, splits any difference between two backbones into an amortized part and an attainable part, case by case.',
    ],
    scope: [
      '**Scoring direction.** Every atlas result is scored atlas to subject, the direction of the public benchmark, using the inverse transform for the shared setup models. All methods share the evaluation code and the labels.',
      '**Subject-to-subject registration.** The matched U-Net and TransMorph-bspl reach 0.784 Dice and INR-Flow reaches 0.779, with no folded voxels for INR-Flow. The shared setup brings three backbones to within 0.006 of each other.',
      '**Setting dependence.** The matched U-Net leads by 0.003 Dice on the IXI atlas task and leads on abdominal MR and CT, where each backbone is tuned separately. INR-Flow leads the U-Net on the unseen brain cohort. Mapping where each one leads is one of the contributions.',
      '**Statistics.** Each model is one full training run. Effects count only when they are significant after correction and at least twice the reference spread, which is measured on ablations without a significant effect.',
    ],
    learnings: [
      'A control that shares everything except the one thing being tested says more than another entry in a baseline table.',
      'Refining every model to the end of the same objective is a direct way to see what a network contributed.',
      'An ablation table is a statement about one cohort. Repeating it on a second cohort turns it into evidence.',
      'Parameter count matters in practice. A model with 12 percent of the parameters is one that fits beside a clinical pipeline.',
    ],
    figures: [
      { src: '/images/figures/ipmi-study-design.webp', caption: 'The study design. Five backbones predict a velocity field, one deformation model integrates it, and the objective, data, schedule and evaluation stay fixed.', alt: 'Study design: five backbones, one deformation model, one fixed setup' },
      { src: '/images/figures/ipmi-objective-vs-architecture.webp', caption: 'Objective against architecture. Published objectives span 0.077 Dice on IXI atlas registration; five backbones under the shared objective span 0.008. Arrows show the same network before and after the change of setup.', alt: 'Dot plot of test Dice under published and shared objectives' },
      { src: '/images/figures/ipmi-backbones-one-objective.webp', caption: 'One atlas case. INR-Flow raises the mean overlap of 30 structures from 0.41 to 0.77, and three different backbones under one objective give closely matching images, grids and Jacobian maps.', alt: 'Registered brain, deformation grids and Jacobian maps for three backbones' },
      { src: '/images/figures/ipmi-refinement.webp', caption: 'Dice before and after per-case refinement in three settings. The spread between backbones shrinks by 74 to 78 percent.', alt: 'Dice before and after refinement for three backbones' },
      { src: '/images/figures/ipmi-ablation-transfer.webp', caption: 'Each point is one of 28 ablations. The right panel sets its effect in-domain against its effect on an unseen cohort; the two orange points change sign.', alt: 'Scatter of ablation effects in-domain against zero-shot' },
      { src: '/images/figures/architecture.webp', caption: 'INR-Flow. A shared encoder feeds a coarse-to-fine correlation pyramid, a modulated SIREN decodes the velocity at each coordinate, and scaling and squaring integrates it into the deformation.', alt: 'INR-Flow architecture diagram' },
    ],
    links: [
      { label: 'INR-Flow on GitHub', url: 'https://github.com/anirudhnbharadwaj/INR-Flow-Registration', kind: 'repo' },
      { label: 'Request the manuscript', url: 'mailto:anirudhbharadwaj13@gmail.com?subject=INR-Flow%20manuscript', kind: 'paper' },
      { label: 'IXI dataset', url: 'https://brain-development.org/ixi-dataset/', kind: 'dataset' },
      { label: 'OASIS dataset', url: 'https://www.oasis-brains.org/', kind: 'dataset' },
      { label: 'CHAOS benchmark', url: 'https://chaos.grand-challenge.org/', kind: 'dataset' },
    ],
  },

  {
    id: 'vista',
    name: 'VISTA',
    title: 'VISTA: Video Interaction Spatio-Temporal Analysis Benchmark',
    venue: 'CVPR 2026, PVUW Workshop',
    status: 'Workshop paper',
    year: '2026',
    role: 'Co-author, benchmark construction and evaluation',
    oneLiner:
      'A benchmark asking whether vision-language models actually understand interactions in video, or recognize objects and guess the rest.',
    summary:
      'About 12,000 curated video and query pairs organized into an interaction-aware taxonomy, an evaluation harness spanning 11 models, and a diagnostic breakdown showing the behavior behind a single accuracy number.',
    cover: '/images/projects/vista-teaser.webp',
    tags: [
      'Vision-language models',
      'Benchmark design',
      'Evaluation harness',
      'Spatio-temporal reasoning',
      'Taxonomy design',
      'Diagnostics',
    ],
    metrics: [
      { label: 'Curated pairs', value: '~12K', detail: 'video and query', highlight: true },
      { label: 'Models evaluated', value: '11', detail: 'state-of-the-art VLMs' },
      { label: 'Venue', value: 'CVPR 2026', detail: 'PVUW workshop' },
      { label: 'arXiv', value: '2605.01391', detail: 'May 2026' },
    ],
    problem: [
      'Existing benchmarks evaluate spatio-temporal understanding on simple single action videos with closed attribute sets and restricted entity types. Real video is not like that: it is freeform, multi entity and multi action, and the relationships between entities change as the clip runs.',
      'A high aggregate score can hide a model that never reasons about time at all. If a question is answerable from one frame, or from object co-occurrence statistics, the benchmark is measuring recognition rather than understanding. And without a systematic way to separate the axes, there is no way to tell which of the two it was.',
    ],
    approach: [
      'VISTA decomposes videos into interpretable entities, the actions associated with them, and the relational dynamics between them. That decomposition is what makes multi axis diagnostics possible: relational, spatial and temporal understanding can be assessed separately and then reassembled.',
      'Multiple existing datasets are integrated into a single interaction-aware taxonomy, giving roughly 12,000 curated video and query pairs across a wide range of scenes and complexities.',
      'I contributed to benchmark construction and built evaluation infrastructure: running models end to end, normalizing free-form generative output into something comparable, and scoring it automatically. Anyone who has tried to compare open ended text across model families knows this is most of the actual work.',
    ],
    approachFigure: '/images/projects/vista-taxonomy.webp',
    findingFigures: [
      '/images/projects/vista-teaser.webp',
      null,
      '/images/projects/vista-distribution.webp',
      null,
      null,
      '/images/projects/vista-qualitative.webp',
    ],
    findings: [
      'Across 11 state-of-the-art models, breaking aggregate performance down along the taxonomy revealed pronounced spatio-temporal biases that traditional metrics obscure completely. Models that looked comparable in aggregate turned out to behave very differently once the axes were separated.',
      'VISTA is the first large-scale interaction-aware diagnostic benchmark for spatio-temporal understanding in vision-language models.',
      'The diagnostic framing carried directly into my imaging work, where every comparison is paired case by case and repeated on a second cohort.',
    ],
    learnings: [
      'A benchmark is a measurement instrument, and instruments need validating as much as models do.',
      'Normalizing free-form output is the load bearing part of an evaluation harness. Get it right and every number downstream means something.',
      'Aggregate metrics are a compression, and compression discards precisely the information you need for diagnosis.',
    ],
    figures: [
      { src: '/images/projects/vista-teaser.webp', caption: 'VISTA against existing spatio-temporal benchmarks. Prior work focuses on coarse single step reasoning; VISTA targets open set, multi entity, multi action interaction.', alt: 'VISTA compared to existing benchmarks' },
      { src: '/images/projects/vista-taxonomy.webp', caption: 'The taxonomy. Inner rings are coarse categories, the outer ring the fine grained classes that make multi axis diagnosis possible.', alt: 'VISTA taxonomy wheel' },
      { src: '/images/projects/vista-qualitative.webp', caption: 'Qualitative model behavior across the benchmark.', alt: 'VISTA qualitative results' },
      { src: '/images/projects/vista-distribution.webp', caption: 'How the curated pairs distribute across source datasets.', alt: 'VISTA dataset distribution' },
    ],
    links: [
      { label: 'arXiv 2605.01391', url: 'https://arxiv.org/abs/2605.01391', kind: 'paper' },
      { label: 'CVF proceedings', url: 'https://openaccess.thecvf.com/content/CVPR2026W/PVUW/html/Aparcedo_VISTA_A_Benchmark_for_Spatio-Temporal_Interaction_Understanding_in_Videos_CVPRW_2026_paper.html', kind: 'paper' },
      { label: 'Code and data', url: 'https://github.com/aaparcedo/VISTA', kind: 'repo' },
      { label: 'PVUW workshop', url: 'https://pvuw.github.io/', kind: 'external' },
    ],
  },
];

/** The project in progress, shown on the home page beneath the papers. */
export const nextDirection = {
  eyebrow: 'Current project',
  title: 'Measured, or imagined?',
  figure: {
    src: '/images/projects/certified-brain.webp',
    alt: 'Enhanced brain MRI from several methods, with identity and power spectra',
    caption:
      'Top: one region of one brain, enhanced by different methods. Bottom left: how much of each spatial scale belongs to this patient. The certificate stopped at 3.1 mm, against a designed limit of 3.2 mm.',
  },
  paragraphs: [
    'Generative models can turn a portable, low-field MRI into an image that looks like a 3 T scan. A clinician needs to know which of the added detail was measured in this patient, and which was filled in from everyone the model was trained on.',
    '[Khole et al. (2026)](https://arxiv.org/abs/2609.36837) showed that comparing an enhanced scan with **the same person** and with **other people** tells the two apart. I build on that comparison with a calibrated certificate: the finest scale that still belongs to the patient, with a set limit on the error rate, for each model and each scanner.',
    'On 209 brains the certificate recovered the designed resolution limit from data alone, and showing only certified detail raised a generative sampler from 22.19 to 24.01 dB PSNR. A flow matching model, trained on simulated low-field input, is certified to 2.2 mm on Philips scanners and to 2.6 mm on an unseen GE scanner after recalibration on 31 subjects. Averaging 8 samples lowers the detail unrelated to the patient from 48 to 23 percent.',
  ],
};

export const researchSectionMeta = {
  title: 'What makes a medical imaging model work',
  subtitle:
    'A first-author study of what drives learned image registration, and a benchmark that diagnoses how vision-language models understand video. Both come with the full protocol beside the results.',
};
