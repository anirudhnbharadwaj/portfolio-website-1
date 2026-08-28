import { ResearchType } from '@/lib/types/research';

/**
 * Every number in this file is taken from a real run.
 * Where a result went against the hypothesis, it is stated as such.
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
      'A registration model that stores the deformation as a function you can ask for a value anywhere, instead of as numbers parked on a fixed voxel grid.',
    summary:
      'Ranked first of nine methods on IXI atlas registration while staying effectively fold free, using 8.5 times fewer parameters than the transformer baselines. Then I built the control that tried to prove it wrong.',
    cover: '/images/teaser-pareto.webp',
    tags: [
      'Implicit neural representations',
      'Diffeomorphic registration',
      'SIREN',
      'Stationary velocity fields',
      'PyTorch',
      'H100',
    ],
    metrics: [
      { label: 'IXI atlas Dice', value: '0.7726', detail: 'rank 1 of 9, 30 structures', highlight: true },
      { label: 'Folded voxels', value: '~0.0001%', detail: 'effectively diffeomorphic' },
      { label: 'Parameters', value: '5.5M', detail: 'vs 46.8M for TransMorph', highlight: true },
      { label: 'Test cases', value: 'n = 115', detail: 'paired, nine methods' },
      { label: 'OASIS zero shot', value: '0.792', detail: 'best HD95 of all nine' },
      { label: 'Critical difference rank', value: '1.77', detail: 'Friedman, p = 4e-178' },
    ],
    problem: [
      'Deformable registration asks a simple question with a hard answer: given two scans of different people, what is the smooth spatial warp that carries one onto the other? Get it right and you can compare anatomy across a whole population, build atlases, track disease over time, and move a segmentation from a labelled scan onto an unlabelled one.',
      'Almost every deep learning method answers it by predicting a displacement vector at every voxel of a fixed lattice. That choice quietly costs you three things. The field only exists where the grid has nodes, so you cannot ask what the deformation is halfway between two voxels without interpolating. Its spatial derivatives are piecewise constant, which matters because the Jacobian determinant of the warp is how you measure whether the deformation is physically plausible. And the discretisation itself can produce warps that fold, meaning tissue passes through itself, which is anatomically meaningless.',
      'I wanted to know whether replacing the lattice with a continuous function would fix any of that, and more importantly, whether I could prove it rather than assert it.',
    ],
    approach: [
      'QueryPhi predicts a stationary velocity field as a continuous function of coordinates. A shared 3D CNN encoder builds a feature pyramid at strides 1, 2, 4 and 8. A three level local cost volume, in the style of PWC-Net and RAFT, produces a coarse to fine velocity estimate with bounded heads and deep supervision. Unbounded heads were not a design choice I got to make: they diverge, taking Dice from 0.41 to 0.02.',
      'The residual detail comes from a modulated SIREN. Each coordinate gets its own FiLM modulation, predicted from a 222 dimensional conditioning vector that is sampled at the corresponded location rather than the query location. The decoder is zero initialised so training starts exactly at the identity warp, which matters more than it sounds: a registration model that begins by scrambling the image never recovers.',
      'The velocity field is turned into a deformation by scaling and squaring, ten squarings, giving the exponential map of the velocity. Because the field is a function, the Jacobian is available analytically through autograd at any continuous coordinate, not just at grid nodes.',
      'Training is fully unsupervised. The similarity terms are MIND-SSC, multi window local normalised cross correlation, and an edge based normalised gradient field. On top sits a correspondence loss that is an explicit heteroscedastic maximum a posteriori estimator: a softmax matching distribution over the MIND cost volume, a Charbonnier penalty, and a learned precision weight that down weights coordinates where the image evidence is ambiguous. Regularisation is a log barrier on the Jacobian determinant, which is the term actually preventing folds, plus diffusion, bending and masked kinetic energy. Segmentation labels are used only to score the result. The Dice weight during training is exactly zero.',
    ],
    findings: [
      'On IXI atlas to subject registration it ranks first of nine methods, with 0.7726 mean Dice across 30 FreeSurfer structures against 0.7534 for TransMorph-bspl, at roughly 0.0001 percent folded voxels and 5.5M parameters against 46.8M.',
      'On subject to subject registration it comes second at 0.7750, behind TransMorph-bspl at 0.7847 and ahead of everything else. I say that plainly because the honest version of this result is more useful than the flattering one.',
      'Across all nine methods the Friedman and Nemenyi critical difference ranking puts it at 1.77, statistically tied with bspl at 1.80, with both far ahead of the remaining seven at p = 4e-178.',
      'Transferred zero shot to OASIS, a different cohort with a different label protocol and no retraining, it reaches 0.792 Dice with the best boundary error of all nine methods at 1.502 mm, essentially no folding, and retains 91.1 percent of the published in domain ceiling. One method scores 0.008 higher on raw Dice, and pays for it with 0.86 percent folded voxels and 6.6 times the log Jacobian dispersion.',
      'The real contribution is a measurement instrument. Every implicit representation paper in this area asserts that its field is continuous. None of them measure it. I built four metrics that do: field continuity divergence, sub voxel anatomy gain, held out slice gain, and super Nyquist spectral energy, plus a convergence certificate showing the finite difference Jacobian approaches the autograd Jacobian as the step shrinks, with relative error falling from 0.26 to 0.023.',
      'On that instrument the field is measurably not a lattice. Field continuity divergence is 0.013 on isotropic brain MRI and 0.044 on anisotropic abdominal MR, against exactly zero for every grid based baseline. The held out slice test is even cleaner: the representation component of the gain is exactly 0.00000 for a grid, by construction.',
    ],
    honesty: [
      'The claim I started with was that the continuous representation is what produces the accuracy. To test it properly I built GridSVF, a lattice control matched on the loss, the integrator, the data, the schedule, and even my own Optuna tuned hyperparameters. Across a 35 cell, 115 case ablation, the control beat my own model on 6 of 9 metrics on isotropic data. The Dice difference was -0.0034 with a 95 percent confidence interval of -0.0039 to -0.0029, and my model won only 10 of 115 individual cases.',
      'I checked the two comfortable explanations and both failed. It was not undertraining, since both runs were flat over their last ten epochs. It was not an optimisation gap, since the grid control reached a lower final training loss on my own objective. It simply fit the objective better.',
      'The diagnosis is architectural and slightly humbling. My SIREN is conditioned on features sampled trilinearly from a lattice, so its input is already lattice limited. It can smooth, it cannot add information. The grid control keeps a full resolution skip path straight to its output layer. At 1 mm isotropic sampling there is no sub voxel content left to recover, so my conditioning bottleneck is pure cost.',
      'So I rewrote the claim. The contribution is the objective and the topology behaviour, not the representation. Eight of my own components turned out to improve results when removed, and I cut them. I also retracted an earlier claim that the model had a much larger effective receptive field than the transformer baselines. Re measured properly at full resolution from trained checkpoints, TransMorph has the largest receptive field, which is exactly what global self attention should give you.',
      'The sub voxel accuracy claim also failed on its own terms. Re querying the continuous field beats interpolating it by 0.0005 Dice, which is about two percent of one standard deviation. The information is demonstrably present in the field and demonstrably not converting into anatomical accuracy on isotropic brain MRI. Both statements are true at once, and the paper now says so.',
      'On cost I am equally direct. The model is roughly eleven times more expensive in multiply accumulate operations than a grid CNN and is the slowest of the nine at inference. It wins on parameters, accuracy and topology, and loses on latency.',
    ],
    learnings: [
      'A control group that shares your objective is worth more than a benchmark table. The GridSVF experiment cost me my headline and gave me a defensible paper.',
      'Ablations must replicate on both validation and test before they are reported. Five of my components looked significant on the test split alone and were false positives that the validation split caught.',
      'A negative result on the correct measurement is more publishable than a positive result on a proxy. The continuity instrument survived; the accuracy story it was built to support did not.',
      'When a claim keeps failing, the hypothesis may be right but the substrate wrong. Isotropic brain MRI has no sub voxel information left to recover, which makes it the negative control, not the test.',
    ],
    figures: [
      {
        src: '/images/teaser-pareto.webp',
        caption:
          'Accuracy against topology preservation across all nine methods. Bubble area is parameter count. Top right is where you want to be, and small bubbles get there cheaply.',
        alt: 'Scatter plot of mean Dice against topology preservation with bubble size showing parameter count',
      },
      {
        src: '/images/continuity-proof.webp',
        caption:
          'The proof that actually works. Left: the deformation profile along a line. Right: its spatial derivative. The continuous field gives a smooth curve; resampling the same field onto a grid gives a per voxel staircase.',
        alt: 'Two panel figure showing a smooth deformation profile and its derivative compared against a grid staircase',
      },
      {
        src: '/images/rank-cd.webp',
        caption:
          'Critical difference ranking over 115 cases. Overlapping bars mean the difference is not statistically resolvable, which is the honest way to report a near tie.',
        alt: 'Critical difference diagram ranking ten registration methods',
      },
      {
        src: '/images/ood-pareto.webp',
        caption:
          'Zero shot transfer to OASIS. Top left is accurate and topology preserving at the same time. The method with slightly higher Dice sits far to the right, meaning it folds.',
        alt: 'Pareto plot of out of distribution Dice against folded voxel fraction',
      },
      {
        src: '/images/registration-panel.webp',
        caption:
          'A registration case end to end: moving image, fixed image, warped result, the difference map, and the Jacobian determinant field.',
        alt: 'Qualitative registration panel showing moving, fixed and warped brain slices',
      },
      {
        src: '/images/dice-violin.webp',
        caption:
          'Per case Dice distributions. The interesting property is not just the mean but the spread: a tight distribution means the method rarely fails badly on an individual patient.',
        alt: 'Violin plot of per case Dice for ten methods',
      },
      {
        src: '/images/resolution-agnostic.webp',
        caption:
          'Querying the field above training resolution. Accuracy holds where a grid method has to interpolate. This is the capability claim, kept separate from the accuracy claim.',
        alt: 'Line plot of Dice and HD95 against resolution scale',
      },
      {
        src: '/images/loss-landscape.webp',
        caption:
          'Filter normalised loss landscape. A wide flat basin rather than a narrow ravine, which is consistent with the stability seen across seeds.',
        alt: 'Three dimensional loss landscape surface',
      },
    ],
    links: [
      {
        label: 'Preprint on arXiv (submitted, processing)',
        url: 'https://arxiv.org/',
        kind: 'paper',
      },
      { label: 'IXI dataset', url: 'https://brain-development.org/ixi-dataset/', kind: 'dataset' },
      { label: 'OASIS dataset', url: 'https://www.oasis-brains.org/', kind: 'dataset' },
    ],
  },

  {
    id: 'anisotropy',
    name: 'Anisotropy and Topology',
    title:
      'Anisotropy and Topology Preservation in Continuous versus Lattice Deformation Models',
    venue: 'Journal submission targeted',
    status: 'In preparation',
    year: '2026',
    role: 'First author',
    oneLiner:
      'The claim that survived. When voxels are stretched thin along one axis, a continuous field stays physically valid and a voxel grid usually does not.',
    summary:
      'A pre-specified, 150 run controlled study on abdominal MR and CT. The endpoint is not accuracy, it is whether the deformation remains a diffeomorphism as the sampling gets worse.',
    cover: '/images/pareto-dice-fold.webp',
    tags: [
      'Anisotropic sampling',
      'Topology preservation',
      'Dose response',
      'CHAOS',
      'Pre-registration',
      'SLURM',
    ],
    metrics: [
      { label: 'MR fold free rate', value: '88%', detail: 'continuous, 38 of 43 configs', highlight: true },
      { label: 'Grid fold free rate', value: '9%', detail: 'lattice, 3 of 34 configs' },
      { label: 'Fisher exact p', value: '9.3e-13', detail: 'anisotropic MR arm', highlight: true },
      { label: 'CT control', value: 'p = 1.00', detail: '100% vs 100%, no difference' },
      { label: 'Planned runs', value: '150', detail: 'headline, dose, ablation tiers' },
      { label: 'Anisotropy ratio', value: '5 : 1', detail: 'MR, against 1.3 : 1 for CT' },
    ],
    problem: [
      'Clinical images are rarely isotropic. An abdominal MR sequence might have 1.5 mm in plane resolution and 7 mm between slices. Between two slices there is simply no measurement, and any model that stores its deformation on that same lattice inherits the gap.',
      'My earlier attempt to show that a continuous representation helps was framed around sub voxel accuracy, and it failed on isotropic brain MRI. That failure was informative rather than fatal, because it suggested the hypothesis was being tested on the wrong substrate. At 1 mm isotropic there is no missing information to recover, which makes brain MRI the negative control.',
      'So I designed a study where the sampling anisotropy is the independent variable, inside a single benchmark, with everything else held fixed.',
    ],
    approach: [
      'CHAOS provides abdominal MR at roughly 5 to 1 anisotropy and CT at roughly 1.3 to 1, cleanly separated with no overlap, on the same organs and the same task. That gives an internal control rather than a cross dataset comparison, which is much harder to argue with.',
      'The primary endpoint is the fold free rate, the fraction of tuned configurations whose deformation has essentially no voxels with a non positive Jacobian determinant. Accuracy is secondary and only ever compared at matched folding, because a method can always buy Dice by folding.',
      'Both the continuous model and the lattice control get their own equal budget hyperparameter search. On the previous study the grid control ran my tuned settings and beat me anyway, which was conservative against me; here each model gets a fair search so neither result can be dismissed as a tuning artefact.',
      'The statistics were specified before the runs. Bootstrap resampling is over subjects rather than pairs, because pairs share subjects and pair level intervals are anticonservative. Rates use Wilson intervals rather than Wald, which breaks at zero and one hundred percent. The mechanism test is a logistic model with an explicit anisotropy by representation interaction term, so that any confound which is constant across the dose can shift the intercept but cannot manufacture the effect.',
    ],
    findings: [
      'On the anisotropic MR arm, the continuous parameterisation produced a fold free deformation in 88 percent of tuned configurations, 38 of 43, against 9 percent for the lattice, 3 of 34. Fisher exact p is 9.3e-13.',
      'On the near isotropic CT arm the two are indistinguishable: 100 percent against 100 percent, p = 1.00.',
      'That pattern is the point. It is a dose response along the anisotropy axis rather than a single contrast, and the null result on CT is doing as much work as the positive result on MR.',
      'The per axis decomposition backs the mechanism. On anisotropic MR, essentially all of the continuous field measured deviation from a lattice concentrates on the under sampled axis, 0.043 against 0.002 for the two well sampled axes, roughly a factor of 23.',
    ],
    honesty: [
      'There is a confound I have not eliminated yet and I will not publish the claim until I have. The continuous model has a hard displacement clamp; the lattice control does not. A clamp directly limits folding, so in principle it could be the entire effect. The counter evidence is that on isotropic brain data the unclamped grid folds less than my clamped model, so the clamp clearly does not dominate there. That is suggestive, not sufficient, and an unclamped arm is specified and queued.',
      'I also declined to report the accompanying accuracy difference on the fold free subsets. It is a maximum over 38 configurations compared against a maximum over 3, which is a sampling artefact rather than a result. The rate is the robust statistic and it is the only one I quote.',
      'The current numbers come from a search level fidelity run, twelve epochs on twenty four training pairs at one fold, and all four studies are under sampled for the search algorithm used. They are strong enough to justify the full study and not strong enough to be the study.',
    ],
    learnings: [
      'A hypothesis that fails is not necessarily wrong. Sometimes it was tested where the effect cannot exist, and identifying that is progress.',
      'Designing the statistics before the runs changes what you are allowed to conclude, and makes the writing afterwards much faster.',
      'The most valuable arm of an experiment is often the one you expect to show nothing. The CT null is what turns an observation into a dose response.',
      'Naming the confound yourself, in the paper, before a reviewer does, costs one paragraph and buys enormous credibility.',
    ],
    figures: [
      {
        src: '/images/pareto-dice-fold.webp',
        caption:
          'Accuracy against folding. Methods far to the right are buying their Dice with deformations that are not physically valid.',
        alt: 'Pareto plot of Dice against percentage of folded voxels',
      },
      {
        src: '/images/jacobian-hist.webp',
        caption:
          'Jacobian determinant distributions. Mass at or below zero means the deformation folds. The red line at zero is the boundary of anatomical plausibility.',
        alt: 'Histogram of Jacobian determinant values for several methods',
      },
      {
        src: '/images/deform-grids.webp',
        caption:
          'Deformation grids across methods in three planes. Smooth, non self intersecting grid lines are what a valid warp looks like.',
        alt: 'Grid of deformation field visualisations for six methods',
      },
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
    role: 'Co-author, benchmark and evaluation',
    oneLiner:
      'A benchmark that asks whether vision language models actually understand interactions in video, or just recognise objects and guess.',
    summary:
      'About 12,000 curated video and query pairs, an evaluation harness across 11 state of the art models, and a failure analysis showing what aggregate accuracy hides.',
    cover: '/images/wilcoxon.webp',
    tags: ['Vision language models', 'Benchmark design', 'Evaluation harness', 'Failure analysis'],
    metrics: [
      { label: 'Curated pairs', value: '~12K', detail: 'video and query', highlight: true },
      { label: 'Models evaluated', value: '11', detail: 'state of the art VLMs' },
      { label: 'Venue', value: 'CVPR 2026', detail: 'PVUW workshop' },
    ],
    problem: [
      'Vision language models score well on video question answering benchmarks, but a high aggregate number can hide a model that never really reasons about time. If a question can be answered from a single frame, or from object co-occurrence statistics, the benchmark is measuring recognition rather than understanding.',
      'The gap is specifically around interactions: who is doing what to whom, in what order, and whether the relationship changes across the clip.',
    ],
    approach: [
      'We curated roughly 12,000 video and query pairs into a consistent schema designed so that spatio-temporal reasoning is required rather than optional, and so that the data ingests cleanly into models with very different input conventions.',
      'I built the evaluation harness: it runs 11 models end to end, normalises their free form generative output into something comparable, and scores it automatically. Anyone who has tried to compare open ended text output across model families knows this is most of the work.',
      'The analysis is sliced by interaction category rather than reported as a single number.',
    ],
    findings: [
      'Slicing by category exposed systematic spatio-temporal weaknesses that the headline accuracy concealed entirely. Models that looked comparable in aggregate were failing on completely different things.',
      'The diagnostic framing carried directly into my registration work. Reporting a single mean Dice over 30 anatomical structures hides the same kind of structure, which is why my later work reports per structure and per case distributions rather than a mean alone.',
    ],
    learnings: [
      'A benchmark is a measurement instrument, and instruments need validation as much as models do.',
      'Normalising free form output is where evaluation harnesses actually break. Get it wrong and every downstream number is quietly meaningless.',
      'Aggregate metrics are a compression, and compression loses exactly the information you need for diagnosis.',
    ],
    figures: [
      {
        src: '/images/perstructure-dice.webp',
        caption:
          'The habit carried into medical imaging: per structure breakdowns rather than a single average, so a method that fails on small subcortical structures cannot hide behind large ones.',
        alt: 'Bar chart of Dice per anatomical structure across four methods',
      },
    ],
    links: [{ label: 'PVUW workshop', url: 'https://pvuw.github.io/', kind: 'external' }],
  },
];

export const researchSectionMeta = {
  title: 'Research',
  subtitle:
    'Three pieces of work, reported with their failures included. The numbers below are from real runs, and where a result contradicted my hypothesis it is written down as such.',
};
