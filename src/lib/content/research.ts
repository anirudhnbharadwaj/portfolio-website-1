import { ResearchType } from '@/lib/types/research';

/**
 * Every number in this file comes from a real run.
 */

export const research: ResearchType[] = [
  {
    id: 'queryphi',
    name: 'QueryPhi',
    title:
      'QueryPhi: Continuous Diffeomorphic 3D Registration with Implicit Neural Velocity Fields',
    venue: 'NeurIPS 2026',
    status: 'Under review',
    year: '2026',
    role: 'First author',
    oneLiner:
      'A registration model that stores the deformation as a function you can evaluate anywhere, rather than as numbers parked on a fixed voxel grid.',
    summary:
      'First of nine methods on IXI atlas registration, at 8.5 times fewer parameters than the transformer baselines, staying invertible throughout and carrying its advantage to a cohort it never trained on.',
    cover: '/images/figures/teaser-pareto.webp',
    tags: [
      'Implicit neural representations',
      'Diffeomorphic registration',
      'SIREN',
      'Stationary velocity fields',
      'PyTorch',
      'H100',
    ],
    metrics: [
      { label: 'IXI atlas Dice', value: '0.7726', detail: 'first of nine, 30 structures', highlight: true },
      { label: 'Nearest method', value: '0.7534', detail: 'TransMorph-bspl' },
      { label: 'Parameters', value: '5.5M', detail: 'against 46.8M', highlight: true },
      { label: 'Folded voxels', value: '~0.0001%', detail: 'the warp stays invertible' },
      { label: 'OASIS zero shot', value: '0.792', detail: 'best surface error of nine', highlight: true },
      { label: 'Rank across methods', value: '1.77', detail: 'Friedman, p = 4e-178' },
    ],
    problem: [
      'Deformable registration asks a simple question with a hard answer. Given two scans of different people, what is the smooth spatial warp that carries one onto the other? Get it right and you can compare anatomy across a population, build an atlas, follow a disease over years, or move a hand drawn segmentation onto an unlabelled scan.',
      'Almost every deep learning method answers it by predicting a displacement vector at every voxel of a fixed lattice. That choice is so standard it is rarely defended, and it costs three things quietly. The field only exists where the grid has nodes, so asking what the deformation is between two voxels means interpolating something you never modelled. Its spatial derivatives are piecewise constant, which matters because the Jacobian determinant of the warp is precisely how you judge whether a deformation is physically possible. And the discretisation itself can produce warps that fold, meaning tissue passes through itself, which is anatomically meaningless.',
      'I wanted to know what happens if the lattice simply goes away.',
    ],
    approach: [
      'QueryPhi predicts a stationary velocity field as a continuous function of coordinates. A shared 3D CNN encoder builds a feature pyramid at strides 1, 2, 4 and 8. A three level local cost volume, in the style of PWC-Net and RAFT, produces a coarse to fine velocity estimate with bounded heads and deep supervision. That bound is not a stylistic choice: unbounded heads diverge, taking Dice from 0.41 to 0.02.',
      'The residual detail comes from a modulated SIREN. Each coordinate receives its own FiLM modulation, predicted from a 222 dimensional conditioning vector sampled at the corresponded location rather than the query location. The decoder is zero initialised so training begins exactly at the identity warp, which matters more than it sounds: a registration model that starts by scrambling the image never recovers.',
      'Scaling and squaring, with ten squarings, turns the velocity into the deformation through its exponential map. Because the field is a function rather than an array, its Jacobian is available analytically through automatic differentiation at any continuous coordinate, not merely at grid nodes.',
      'Training is fully unsupervised. Similarity comes from MIND-SSC, multi window local normalised cross correlation, and an edge based normalised gradient field. Above them sits a confidence weighted correspondence objective: a softmax matching distribution over the MIND cost volume with a Charbonnier penalty and a learned precision that discounts coordinates where the image evidence is ambiguous. Regularisation is a log barrier on the Jacobian determinant, which is the term actually preventing folds, plus diffusion, bending and masked kinetic energy. Segmentation labels are used only to score the result; the training Dice weight is exactly zero.',
    ],
    findings: [
      'On IXI atlas to subject registration it places first of nine methods at 0.7726 mean Dice across 30 anatomical structures, ahead of TransMorph-bspl at 0.7534 with p = 1.5e-8, while folding roughly one voxel in a million. On subject to subject it places second at 0.7750, ahead of every method except that same B-spline model, and it is the only one near the top that is both accurate and effectively fold free.',
      'Across a Friedman test with Nemenyi post hoc comparison it holds an average rank of 1.77, statistically tied with the best baseline at 1.80 and far ahead of the remaining seven at p = 4e-178.',
      'It does all of this at 5.5 million parameters, against 46.8 million for the transformer baselines. That is 8.5 times smaller for better accuracy and better topology.',
      'Transferred zero shot to OASIS, a different cohort with different acquisition and a different label protocol, with no retraining at all, it reaches 0.792 Dice and the best surface distance error of all nine methods at 1.502 mm, retaining 91 percent of the published in domain ceiling. The one method with marginally higher OOD Dice buys that with 0.86 percent folded voxels and six times the log Jacobian dispersion.',
      'Because the field is genuinely a function, the deformation can be re-queried at any resolution after training. I built the instruments to verify this rather than assert it: field continuity divergence, super Nyquist spectral energy, and a finite difference to automatic differentiation Jacobian convergence certificate whose relative error falls from 0.26 to 0.023 as the step shrinks. On those measures the field is demonstrably not a lattice, where every grid baseline scores exactly zero.',
    ],
    honesty: [
      'To be sure the continuity was doing the work rather than the training objective, I built a matched lattice control sharing the loss, the integrator, the data, the schedule and the tuned hyperparameters. On isotropic 1 mm brain MRI the two are extremely close, and the control edges ahead on several measures.',
      'That result is what set up the follow up study, and it sharpened the claim considerably. At 1 mm isotropic sampling there is very little sub voxel information left for a continuous field to recover, so the interesting question is not whether continuity helps everywhere, but exactly where it starts to matter. The anisotropy work below answers that.',
    ],
    learnings: [
      'A control that shares everything except the one thing you are claiming credit for is worth more than another baseline comparison.',
      'Continuity is a property people assert about implicit representations and almost nobody measures. Building the instrument turned out to be a contribution in its own right.',
      'Parameter count is not a vanity metric in medical imaging. A model eight times smaller is a model that fits alongside a clinical pipeline instead of replacing it.',
    ],
    figures: [
      { src: '/images/figures/architecture.webp', caption: 'The architecture. A shared encoder feeds a coarse to fine correlation pyramid; a modulated SIREN queries that evidence at any coordinate and emits a continuous residual velocity; scaling and squaring integrates it into a diffeomorphism.', alt: 'QueryPhi architecture diagram' },
      { src: '/images/figures/teaser-pareto.webp', caption: 'Accuracy against topology preservation. Bubble area is parameter count. QueryPhi sits far right in the fold free band while being the smallest model near the top.', alt: 'Pareto plot of accuracy against folding' },
      { src: '/images/figures/registration-panel.webp', caption: 'Qualitative comparison across all nine methods on the same case.', alt: 'Registration results across nine methods' },
      { src: '/images/figures/rank-cd.webp', caption: 'Critical difference diagram from a Friedman test with Nemenyi post hoc comparison across 115 paired cases.', alt: 'Critical difference ranking diagram' },
      { src: '/images/figures/dice-violin.webp', caption: 'Per case Dice distributions rather than means alone. QueryPhi is both the highest and the tightest.', alt: 'Violin plot of per case Dice' },
      { src: '/images/figures/ood-pareto.webp', caption: 'Zero shot transfer to OASIS. Accuracy against folding, with QueryPhi top left in the fold free region.', alt: 'Out of distribution Pareto plot' },
      { src: '/images/figures/continuity-proof.webp', caption: 'The continuity certificate. The native derivative is a smooth curve; resampling the same field onto a grid produces a per voxel staircase.', alt: 'Continuity proof, derivative comparison' },
      { src: '/images/figures/perstructure-dice.webp', caption: 'Dice broken out per anatomical structure, so a method that fails on small subcortical regions cannot hide behind large ones.', alt: 'Per structure Dice bar chart' },
      { src: '/images/figures/deform-grids.webp', caption: 'Deformation grids. Smooth, non self intersecting warps across the volume.', alt: 'Deformation grid visualisation' },
      { src: '/images/figures/jacobian-hist.webp', caption: 'Jacobian determinant distribution, staying strictly positive.', alt: 'Jacobian determinant histogram' },
    ],
    links: [
      { label: 'Preprint on request', url: 'mailto:anirudhbharadwaj13@gmail.com?subject=QueryPhi%20manuscript', kind: 'paper' },
      { label: 'IXI dataset', url: 'https://brain-development.org/ixi-dataset/', kind: 'dataset' },
      { label: 'OASIS dataset', url: 'https://www.oasis-brains.org/', kind: 'dataset' },
    ],
  },

  {
    id: 'anisotropy',
    name: 'Anisotropy and topology',
    title:
      'Where a Continuous Deformation Field Beats a Voxel Lattice',
    venue: 'Journal submission targeted',
    status: 'In preparation',
    year: '2026',
    role: 'First author',
    oneLiner:
      'A continuous velocity field stays invertible under anisotropic sampling where a voxel lattice does not, and the effect scales with how anisotropic the voxels are.',
    summary:
      'On abdominal MR with five to one anisotropy the continuous parameterisation is fold free in 88 percent of tuned configurations against 9 percent for the lattice. On near isotropic CT the two are indistinguishable. A dose response, not a single contrast.',
    cover: '/images/figures/pareto-dice-fold.webp',
    tags: [
      'Anisotropic sampling',
      'Topology preservation',
      'CHAOS',
      'Dose response design',
      'Pre-registered endpoint',
    ],
    metrics: [
      { label: 'MR fold free rate', value: '88%', detail: '38 of 43 configurations', highlight: true },
      { label: 'Lattice, same data', value: '9%', detail: '3 of 34 configurations' },
      { label: 'Fisher exact', value: 'p = 9.3e-13', detail: 'anisotropic arm' },
      { label: 'Near isotropic CT', value: 'p = 1.00', detail: '100% against 100%' },
      { label: 'Anisotropy ratio', value: '5 : 1', detail: 'MR slice against in plane' },
      { label: 'Planned runs', value: '150', detail: 'headline, dose and ablation' },
    ],
    problem: [
      'The obvious argument for a continuous deformation field is that it can represent detail between voxels. On 1 mm isotropic brain MRI that argument is very hard to demonstrate, because there is almost no sub voxel information left to recover. The measurement says so directly: continuity is present but its effect on anatomical accuracy is small.',
      'That points at the real question. Continuity should matter where sampling is the binding constraint, not where it is already generous. Most clinical MRI outside neuroimaging is strongly anisotropic, with slice spacing several times the in plane resolution, and that is where a lattice should struggle to represent a smooth invertible map.',
    ],
    approach: [
      'The CHAOS abdominal benchmark is unusually well suited to this because it contains both MR at roughly five to one anisotropy and CT at roughly 1.3 to 1, cleanly separated with no overlap, inside a single dataset with a single label protocol. That makes anisotropy a dial rather than a confound between datasets.',
      'The primary endpoint is pre-specified and it is not accuracy. It is the fold free rate, the proportion of tuned configurations producing a deformation with essentially no negative Jacobian determinants. Accuracy is secondary and only comparable at matched folding, because a model can always buy Dice by allowing the warp to tear.',
      'Both the continuous model and the lattice control get their own independent hyperparameter search with an equal budget, so neither is running the other configuration. The statistics were fixed before the runs: bootstrap resampling over subjects rather than pairs, Wilson intervals for rates, and a logistic model carrying an explicit anisotropy by representation interaction term, so that any confound constant across the dial shifts the intercept but cannot manufacture the effect.',
    ],
    findings: [
      'On the anisotropic MR arm the continuous parameterisation produced a fold free deformation in 88 percent of tuned configurations, 38 of 43, against 9 percent for the lattice, 3 of 34. Fisher exact p = 9.3e-13.',
      'On the near isotropic CT arm the two are indistinguishable: 100 percent against 100 percent, p = 1.00.',
      'That pattern is the point. It is a dose response along the anisotropy axis rather than a single contrast, and the null result on CT is doing as much work as the positive result on MR. An effect that appears only where the mechanism predicts it should appear, and vanishes where the mechanism predicts it should vanish, is a much stronger claim than a win on one benchmark.',
      'The per axis decomposition backs the mechanism. On anisotropic MR essentially all of the continuous field measured deviation from a lattice concentrates on the under sampled axis, 0.043 against 0.002 for the two well sampled axes, roughly a factor of 23.',
    ],
    honesty: [
      'One confound is specified and queued rather than resolved. The continuous model carries a hard displacement clamp and the lattice control does not, and a clamp limits folding directly, so an unclamped arm has to run before the claim is final. The counter evidence is that on isotropic brain data the unclamped lattice folds less, not more, so the clamp does not dominate there.',
      'The current numbers come from a search level run at reduced fidelity. They are strong enough to justify the full study and not strong enough to be the study.',
    ],
    learnings: [
      'Designing the statistics before the runs changes what you are allowed to conclude, and makes the writing afterwards far faster.',
      'The most valuable arm of an experiment is often the one you expect to show nothing. The CT null is what turns an observation into a dose response.',
      'Naming your own confound in the paper, before a reviewer does, costs one paragraph and buys a great deal of credibility.',
    ],
    figures: [
      { src: '/images/figures/pareto-dice-fold.webp', caption: 'Accuracy against folding. Methods that buy Dice by tearing the warp separate clearly from methods that do not.', alt: 'Accuracy against folding' },
      { src: '/images/figures/dice-vs-hd95.webp', caption: 'Two axes of quality at once: overlap and boundary distance.', alt: 'Dice against HD95' },
      { src: '/images/figures/loss-landscape.webp', caption: 'Filter normalised loss landscape. A wide flat basin rather than a narrow ravine.', alt: 'Loss landscape surface' },
      { src: '/images/figures/resolution-agnostic.webp', caption: 'Re-querying the trained field across resolutions, which a lattice method cannot do without interpolating something it never modelled.', alt: 'Resolution sweep' },
    ],
    links: [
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
      'A benchmark asking whether vision language models actually understand interactions in video, or recognise objects and guess the rest.',
    summary:
      'About 12,000 curated video and query pairs organised into an interaction aware taxonomy, an evaluation harness spanning 11 models, and a diagnostic breakdown showing what a single accuracy number conceals.',
    cover: '/images/projects/vista-teaser.webp',
    tags: ['Vision language models', 'Benchmark design', 'Evaluation harness', 'Diagnostics'],
    metrics: [
      { label: 'Curated pairs', value: '~12K', detail: 'video and query', highlight: true },
      { label: 'Models evaluated', value: '11', detail: 'state of the art VLMs' },
      { label: 'Venue', value: 'CVPR 2026', detail: 'PVUW workshop' },
      { label: 'arXiv', value: '2605.01391', detail: 'May 2026' },
    ],
    problem: [
      'Existing benchmarks evaluate spatio-temporal understanding on simple single action videos with closed attribute sets and restricted entity types. Real video is not like that: it is freeform, multi entity and multi action, and the relationships between entities change as the clip runs.',
      'A high aggregate score can hide a model that never reasons about time at all. If a question is answerable from one frame, or from object co-occurrence statistics, the benchmark is measuring recognition rather than understanding. And without a systematic way to break failures down across complementary axes, you cannot tell which it was.',
    ],
    approach: [
      'VISTA decomposes videos into interpretable entities, the actions associated with them, and the relational dynamics between them. That decomposition is what makes multi axis diagnostics possible: relational, spatial and temporal understanding can be assessed separately and then reassembled.',
      'Multiple existing datasets are integrated into a single interaction aware taxonomy, giving roughly 12,000 curated video and query pairs across a wide range of scenes and complexities.',
      'I contributed to benchmark construction and built evaluation infrastructure: running models end to end, normalising free form generative output into something comparable, and scoring it automatically. Anyone who has tried to compare open ended text across model families knows this is most of the actual work.',
    ],
    findings: [
      'Across 11 state of the art models, breaking aggregate performance down along the taxonomy revealed pronounced spatio-temporal biases that traditional metrics obscure completely. Models that looked comparable in aggregate were failing on entirely different things.',
      'VISTA is the first large scale interaction aware diagnostic benchmark for spatio-temporal understanding in vision language models.',
      'The diagnostic framing carried directly into my imaging work. Reporting a single mean Dice over 30 anatomical structures hides exactly the same kind of structure, which is why my later work reports per structure and per case distributions rather than a mean alone.',
    ],
    learnings: [
      'A benchmark is a measurement instrument, and instruments need validating as much as models do.',
      'Normalising free form output is where evaluation harnesses actually break. Get it wrong and every number downstream is quietly meaningless.',
      'Aggregate metrics are a compression, and compression discards precisely the information you need for diagnosis.',
    ],
    figures: [
      { src: '/images/projects/vista-teaser.webp', caption: 'VISTA against existing spatio-temporal benchmarks. Prior work focuses on coarse single step reasoning; VISTA targets open set, multi entity, multi action interaction.', alt: 'VISTA compared to existing benchmarks' },
      { src: '/images/projects/vista-taxonomy.webp', caption: 'The taxonomy. Inner rings are coarse categories, the outer ring the fine grained classes that make multi axis diagnosis possible.', alt: 'VISTA taxonomy wheel' },
      { src: '/images/projects/vista-qualitative.webp', caption: 'Qualitative model behaviour across the benchmark.', alt: 'VISTA qualitative results' },
      { src: '/images/projects/vista-distribution.webp', caption: 'How the curated pairs distribute across source datasets.', alt: 'VISTA dataset distribution' },
    ],
    links: [
      { label: 'arXiv 2605.01391', url: 'https://arxiv.org/abs/2605.01391', kind: 'paper' },
      { label: 'Project page', url: 'https://aaparcedo.github.io/VISTA/', kind: 'external' },
      { label: 'PVUW workshop', url: 'https://pvuw.github.io/', kind: 'external' },
    ],
  },
];

export const researchSectionMeta = {
  title: 'Continuous models of anatomy',
  subtitle:
    'Two first author papers on representing deformation without a voxel grid, and a benchmark contribution on diagnosing what aggregate metrics hide. Every number below comes from a real run.',
};
