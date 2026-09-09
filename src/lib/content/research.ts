import { ResearchType } from '@/lib/types/research';

/**
 * Every number here is checked against the result tables in
 * results_final/figures and against the wording of the manuscript itself.
 * Where the paper is careful about a claim, this file is careful in the same
 * way: the topology result is empirical rather than guaranteed, and the
 * anisotropy work is an open direction, not a finding.
 */

export const research: ResearchType[] = [
  {
    id: 'queryphi',
    name: 'QueryPhi',
    title:
      'QueryPhi: A Compact Pair-Conditioned Continuous-Query Model for Diffeomorphic 3D Registration',
    venue: 'NeurIPS 2026',
    status: 'Under review',
    year: '2026',
    role: 'First author',
    oneLiner:
      'A registration model that stores the deformation as a function you can evaluate anywhere, rather than as numbers parked on a fixed voxel grid.',
    summary:
      'Highest mean Dice of all ten evaluated methods on IXI atlas registration, at 8.5 times fewer parameters than the transformer baselines, near fold free, and carrying the best boundary accuracy to a cohort it never trained on.',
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
      { label: 'IXI atlas Dice', value: '0.7726', detail: 'first of ten, 95% CI 0.769 to 0.776', highlight: true },
      { label: 'Nearest method', value: '0.7534', detail: 'TransMorph-bspl, p = 1.5e-8' },
      { label: 'Parameters', value: '5.51M', detail: 'against 46.8M for the transformers', highlight: true },
      { label: 'Folded voxels', value: '0.0001%', detail: 'near fold free, empirical' },
      { label: 'OASIS zero shot', value: '1.502 mm', detail: 'best HD95 of nine methods', highlight: true },
      { label: 'Average rank', value: '1.77', detail: 'Friedman and Nemenyi, ten methods' },
    ],
    problem: [
      'Deformable registration asks a simple question with a hard answer. Given two scans of different people, what is the smooth spatial warp that carries one onto the other? Get it right and you can compare anatomy across a population, build an atlas, follow a disease over years, or move a hand drawn segmentation onto an unlabelled scan.',
      'Almost every deep learning method answers it by predicting a displacement vector at every voxel of a fixed lattice. That choice is so standard it is rarely defended, and it costs three things quietly. The field only exists where the grid has nodes, so asking what the deformation is between two voxels means interpolating something you never modelled. Its spatial derivatives are piecewise constant, which matters because the Jacobian determinant of the warp is precisely how you judge whether a deformation is physically possible. And the discretisation itself can produce warps that fold, meaning tissue passes through itself.',
      'I wanted to know what happens if the lattice simply goes away.',
    ],
    approach: [
      'QueryPhi predicts a stationary velocity field as a continuous function of coordinates. A shared 3D CNN encoder builds a feature pyramid at strides 1, 2, 4 and 8. A three level local cost volume, in the style of PWC-Net and RAFT, produces a coarse to fine velocity estimate with bounded heads and deep supervision. That bound is not a stylistic choice: unbounded heads diverge, taking Dice from 0.41 to 0.02.',
      'The residual detail comes from a modulated SIREN. Each coordinate receives its own FiLM modulation, predicted from a 222 dimensional conditioning vector sampled at the corresponded location rather than the query location. The decoder is zero initialised so training begins exactly at the identity warp, which matters more than it sounds: a model that starts by scrambling the image never recovers.',
      'Scaling and squaring, with ten squarings, turns the velocity into the deformation through its exponential map. Because the field is a function rather than an array, its Jacobian is available analytically through automatic differentiation at any continuous coordinate, not merely at grid nodes.',
      'Training is fully unsupervised. Similarity comes from MIND-SSC, multi window local normalised cross correlation, and an edge based normalised gradient field. Above them sits a confidence weighted correspondence objective: a softmax matching distribution over the MIND cost volume with a Charbonnier penalty and a learned precision that discounts coordinates where the image evidence is ambiguous. Regularisation is a log barrier on the Jacobian determinant, which is the term actually preventing folds, plus diffusion, bending and masked kinetic energy. Segmentation labels are used only to score the result; the training Dice weight is exactly zero.',
    ],
    approachFigure: '/images/figures/architecture.webp',
    // each finding paired with the figure that actually evidences it
    findingFigures: [
      '/images/figures/perstructure-dice.webp',
      '/images/figures/dice-violin.webp',
      '/images/figures/rank-cd.webp',
      '/images/figures/teaser-pareto.webp',
      '/images/figures/jacobian-hist.webp',
      '/images/figures/ood-pareto.webp',
      '/images/figures/continuity-proof.webp',
    ],
    findings: [
      'On IXI atlas to subject registration it attains the highest mean Dice of all ten evaluated methods at 0.7726, with a 95 percent confidence interval of 0.769 to 0.776, and it is best on every anatomy group: subcortical 0.794, cortical 0.710, ventricular 0.814. It also leads on boundary distance at 1.653 mm.',
      'The margin is consistent case by case rather than an average effect. Two sided paired Wilcoxon tests place it above every baseline, including the strongest near fold free one, TransMorph-bspl at 0.7534 with p = 1.5e-8, and the flagship TransMorph at 0.7419 with p = 5.9e-13. All nine comparisons hold at p below 3e-8 after Holm correction.',
      'A Friedman test with Nemenyi post hoc analysis over all ten methods and 115 cases gives it the best average rank at 1.77, against 1.81 for TransMorph-bspl, with both well separated from the rest.',
      'It does this at 5.51 million parameters against 46.8 million for the transformer baselines, which is 8.5 times smaller. The very small methods in the comparison, VoxelMorph and MIDIR at around 0.27 million, are smaller still but far less accurate.',
      'The accuracy comes with a near fold free deformation, 0.0001 percent of voxels. Two baselines record no folds at all, and one of them, TransMorph-bspl, is also the closest on accuracy at 0.7534, so the claim is that QueryPhi leads a field that keeps topology rather than that it is alone in keeping it. The transformers that come nearest on accuracy fold 1.5 to 1.6 percent of voxels, four orders of magnitude more. Holding both at once is the result.',
      'Transferred zero shot to OASIS, a different cohort with different acquisition and a different label protocol, with no retraining at all, it gives the best boundary accuracy of all nine methods in that comparison at 1.502 mm, and retains 91 percent of the published in domain ceiling while staying near fold free.',
      'Because the field is genuinely a function, the deformation can be re-queried at any output resolution after training. I built instruments to verify that rather than assert it: field continuity divergence, super Nyquist spectral energy, and a finite difference to automatic differentiation Jacobian convergence certificate whose relative error falls from 0.26 to 0.023 as the step shrinks.',
    ],
    honesty: [
      '**Topology is empirical, not guaranteed.** The deformation is near fold free rather than provably diffeomorphic: at the reported operating point roughly 1e-4 percent of voxels have a non positive Jacobian determinant under central differences, and the minimum determinant is negative. The paper states this plainly rather than claiming a guarantee the discretisation does not provide.',
      'Continuous query concerns the decoder output, not the input. The encoder and correlation pyramid still run at the training resolution, so robustness to different input voxel spacings and to anisotropic acquisition is not something this paper demonstrates. Establishing it means training and testing across isotropic and anisotropic spacings with every baseline held to the same protocol, which is the direction described below.',
      'The comparisons in the analysis section are associations. A matched lattice control, sharing the loss, the integrator, the data, the schedule and an equal tuning budget, is what separates the representation from the training objective, and on isotropic 1 mm brain MRI that control beat this model on 6 of 9 metrics. The claim was re-scoped to what survived it. On 5:1 anisotropic MR the continuous parameterisation was fold free in 38 of 43 search trials against 3 of 34 for the lattice (Fisher p = 9.3e-13), while on near-isotropic CT both were fold free. That is search-level evidence for an association rather than an established mechanism: the displacement clamp confound and the decimation sweep that would turn two points into a dose response are specified and queued, not run.',
      'NePhi is not in the comparison, and it is the closest published work to mine: a neural deformation field that is likewise approximately rather than provably diffeomorphic. Its repository lists pretrained weights and evaluation scripts as not yet released and ships a lung configuration, so including it fairly means training from scratch on IXI at the tuning budget every other method here received. Queued, rather than quietly omitted.',
      'The headline is atlas to subject registration, and it is not the only task in the paper. On subject to subject pairwise registration QueryPhi **comes second at 0.7750**, behind TransMorph-bspl at 0.7847 and ahead of everything else. Saying first of ten without that qualifier would be selecting the task that flatters the result.',
      'The zero shot transfer is likewise not a clean sweep. TransMorph scores 0.008 higher than QueryPhi on raw OASIS Dice. It pays for it with 0.86 percent folded voxels against 0.0003, so the deformation is not physically admissible, but **on the overlap number alone it wins** and the comparison should say so.',
    ],
    learnings: [
      'A control that shares everything except the one thing you are claiming credit for is worth more than another baseline comparison.',
      'Continuity is a property people assert about implicit representations and almost nobody measures. Building the instrument turned out to be worth as much as the model.',
      'Parameter count is not a vanity metric in medical imaging. A model eight times smaller is one that fits alongside a clinical pipeline instead of replacing it.',
      'Reporting the confidence interval and the per structure breakdown, rather than a single mean, is what makes a result survive contact with a careful reader.',
    ],
    figures: [
      { src: '/images/figures/architecture.webp', caption: 'The architecture. A shared encoder feeds a coarse to fine correlation pyramid; a modulated SIREN queries that evidence at any coordinate and emits a continuous residual velocity; scaling and squaring integrates it into the deformation.', alt: 'QueryPhi architecture diagram' },
      { src: '/images/figures/teaser-pareto.webp', caption: 'Accuracy against topology preservation. Bubble area is parameter count. QueryPhi sits far right in the near fold free band while being the smallest model near the top.', alt: 'Pareto plot of accuracy against folding' },
      { src: '/images/figures/registration-panel.webp', caption: 'Qualitative comparison across all ten methods on the same case.', alt: 'Registration results across ten methods' },
      { src: '/images/figures/rank-cd.webp', caption: 'Critical difference diagram from a Friedman test with Nemenyi post hoc comparison over ten methods and 115 paired cases.', alt: 'Critical difference ranking diagram' },
      { src: '/images/figures/dice-violin.webp', caption: 'Per case Dice distributions rather than means alone. QueryPhi is both the highest and the tightest.', alt: 'Violin plot of per case Dice' },
      { src: '/images/figures/ood-pareto.webp', caption: 'Zero shot transfer to OASIS. Accuracy against folding, with QueryPhi in the near fold free region.', alt: 'Out of distribution Pareto plot' },
      { src: '/images/figures/continuity-proof.webp', caption: 'The continuity certificate. The native derivative is a smooth curve; resampling the same field onto a grid produces a per voxel staircase.', alt: 'Continuity proof, derivative comparison' },
      { src: '/images/figures/perstructure-dice.webp', caption: 'Dice broken out per anatomical structure, so performance on small subcortical regions is visible next to the large ones.', alt: 'Per structure Dice bar chart' },
      { src: '/images/figures/dice-vs-hd95.webp', caption: 'Two axes of quality at once: region overlap and boundary distance.', alt: 'Dice against HD95' },
      { src: '/images/figures/deform-grids.webp', caption: 'Deformation grids. Smooth, non self intersecting warps across the volume.', alt: 'Deformation grid visualisation' },
      { src: '/images/figures/jacobian-hist.webp', caption: 'Jacobian determinant distribution across the volume.', alt: 'Jacobian determinant histogram' },
      { src: '/images/figures/resolution-agnostic.webp', caption: 'Re-querying the trained field across output resolutions, which a lattice method cannot do without interpolating something it never modelled.', alt: 'Resolution sweep' },
      { src: '/images/figures/loss-landscape.webp', caption: 'Filter normalised loss landscape. A wide flat basin rather than a narrow ravine.', alt: 'Loss landscape surface' },
    ],
    links: [
      { label: 'Manuscript on request', url: 'mailto:anirudhbharadwaj13@gmail.com?subject=QueryPhi%20manuscript', kind: 'paper' },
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
      'A benchmark asking whether vision language models actually understand interactions in video, or recognise objects and guess the rest.',
    summary:
      'About 12,000 curated video and query pairs organised into an interaction aware taxonomy, an evaluation harness spanning 11 models, and a diagnostic breakdown showing what a single accuracy number averages away.',
    cover: '/images/projects/vista-teaser.webp',
    tags: [
      'Vision language models',
      'Benchmark design',
      'Evaluation harness',
      'Spatio-temporal reasoning',
      'Taxonomy design',
      'Diagnostics',
    ],
    metrics: [
      { label: 'Curated pairs', value: '~12K', detail: 'video and query', highlight: true },
      { label: 'Models evaluated', value: '11', detail: 'state of the art VLMs' },
      { label: 'Venue', value: 'CVPR 2026', detail: 'PVUW workshop' },
      { label: 'arXiv', value: '2605.01391', detail: 'May 2026' },
    ],
    problem: [
      'Existing benchmarks evaluate spatio-temporal understanding on simple single action videos with closed attribute sets and restricted entity types. Real video is not like that: it is freeform, multi entity and multi action, and the relationships between entities change as the clip runs.',
      'A high aggregate score can hide a model that never reasons about time at all. If a question is answerable from one frame, or from object co-occurrence statistics, the benchmark is measuring recognition rather than understanding. And without a systematic way to separate the axes, there is no way to tell which of the two it was.',
    ],
    approach: [
      'VISTA decomposes videos into interpretable entities, the actions associated with them, and the relational dynamics between them. That decomposition is what makes multi axis diagnostics possible: relational, spatial and temporal understanding can be assessed separately and then reassembled.',
      'Multiple existing datasets are integrated into a single interaction aware taxonomy, giving roughly 12,000 curated video and query pairs across a wide range of scenes and complexities.',
      'I contributed to benchmark construction and built evaluation infrastructure: running models end to end, normalising free form generative output into something comparable, and scoring it automatically. Anyone who has tried to compare open ended text across model families knows this is most of the actual work.',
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
      'Across 11 state of the art models, breaking aggregate performance down along the taxonomy revealed pronounced spatio-temporal biases that traditional metrics obscure completely. Models that looked comparable in aggregate turned out to behave very differently once the axes were separated.',
      'VISTA is the first large scale interaction aware diagnostic benchmark for spatio-temporal understanding in vision language models.',
      'The diagnostic framing carried directly into my imaging work. A single mean Dice over 30 anatomical structures averages away the same kind of detail, which is why the registration work reports per structure and per case distributions alongside it.',
    ],
    learnings: [
      'A benchmark is a measurement instrument, and instruments need validating as much as models do.',
      'Normalising free form output is the load bearing part of an evaluation harness. Get it right and every number downstream means something.',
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

/** The open direction, stated as a direction rather than as a result. */
export const nextDirection = {
  eyebrow: 'Where this goes next',
  title: 'Input resolution, and anisotropic acquisition',
  paragraphs: [
    'The continuous query in QueryPhi concerns the decoder output. The encoder and the correlation pyramid still run at the resolution the model was trained on, so the paper is explicit that robustness to different input voxel spacings, and to anisotropic acquisition, is not something it demonstrates.',
    'That gap is the most interesting thing about the result. A continuous field should earn its keep **exactly where sampling is the binding constraint**, and on 1 mm isotropic brain MRI sampling is generous. Most clinical MRI outside neuroimaging is not: an abdominal sequence might be 1.5 mm in plane and 7 mm between slices, close to five to one.',
    'So the work in progress is a controlled study on a benchmark that contains both, with anisotropy as a dial inside one dataset rather than a difference between datasets, the endpoint pre-specified as topology rather than accuracy, and every method held to the same protocol. Early search level runs are encouraging and are nowhere near the fidelity needed to make the claim, which is why the paper lists this as a limitation rather than a finding.',
  ],
};

export const researchSectionMeta = {
  title: 'Continuous models of anatomy',
  subtitle:
    'A first author paper on representing deformation without a voxel grid, and a benchmark contribution on diagnosing what aggregate metrics hide. Both are written up with the caveats sitting next to the results rather than after them.',
};
