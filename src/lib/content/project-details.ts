import { ProjectDetailType } from '@/lib/types/research';

/**
 * Every number here comes from the logs, reports or result tables committed in
 * the corresponding repository, and every image is output produced by that
 * project. Nothing is borrowed between cards.
 */

const GH = 'https://github.com/anirudhnbharadwaj';

export const projectDetails: ProjectDetailType[] = [
  {
    id: 'balm',
    name: 'BALM: spend the tokens where the tumor is',
    blurb:
      'Boundary-aware token merging for vision transformers. A frozen DINOv3 encoder keeps its full validation accuracy on brain tumor MRI with 100 of its 225 tokens, and runs 1.45 times faster.',
    year: '2026',
    context: 'CAP 6411 Computer Vision Systems, team of four',
    family: 'medical',
    cover: '/images/projects/balm-report-latency.webp',
    tags: ['DINOv3', 'Token merging', 'Efficient inference', 'BraTS 2023', 'PyTorch', 'CUDA benchmarking', 'pytest'],
    problem:
      'A vision transformer gives every patch of a brain slice the same compute, although most patches are background or healthy tissue. The simplest way to make it faster is to lower the input resolution, and that is a strong baseline because it is genuinely quick. The goal was to beat it at the same measured latency, on 3D brain tumor segmentation, with the error analysis carried out where it matters most: at the tumor boundary.',
    approach:
      'I designed and built BALM, boundary-aware local merging, which runs inside a frozen DINOv3 ViT-B/16. After the first transformer block, a linear probe with 769 parameters predicts which tokens touch tumor, with a held-out AUC of 0.988. Three rounds of local matching on nested lattices then merge the remaining tokens into compact groups down to an exact budget, and likely tumor tokens merge last. The decoder still receives the full grid, so the backbone and the decoder stay as trained. I also built the evaluation pipeline for the team: 3D boundary, token-patch and lesion metrics, paired statistics, checkpoint provenance and comparability checks across 45 variants, with 75 unit tests.',
    outcome:
      'On all 187 validation patients, BALM matches the full model with 100 of 225 tokens, 0.8347 against 0.8346 macro Dice, at 1.45 times the speed. With 64 tokens it runs 1.63 times faster at 0.829. At every matched latency from 24 ms it outperforms lower resolution by 0.075 to 0.13 Dice, for 146 to 186 of the 187 patients per tumor region (Holm-adjusted p < 1e-4). The boundary stays sharp: the error rate inside tumor-boundary tokens is 10.8 percent for BALM and for the full model, against 18 to 21 percent at lower resolution, and BALM detects 89 percent of enhancing lesions between 100 and 1,000 voxels, the same as the full model. Four minutes of decoder fine-tuning lifts it further, to 0.8448. The core comparison holds on the final, longer-trained checkpoint. Latency is measured on an RTX 4080 with 32 slices per batch at half precision.',
    learning:
      'The first block of a frozen foundation model already knows roughly where the tumor is, and 769 parameters are enough to read it out. Comparing methods at equal measured latency, rather than at equal token count, is what makes the result useful to somebody choosing how to deploy a model.',
    metrics: [
      { label: 'Speedup', value: '1.45×', detail: 'with 100 of 225 tokens', highlight: true },
      { label: 'Macro Dice', value: '0.8347', detail: 'full model 0.8346', highlight: true },
      { label: 'Over lower resolution', value: '+0.075 to +0.13', detail: 'Dice at matched latency' },
      { label: 'Tumor prior', value: '769', detail: 'parameters, AUC 0.988' },
    ],
    gallery: [
      { src: '/images/projects/balm-report-latency.webp', caption: 'Accuracy against measured latency on 187 validation patients. BALM, in blue, holds the accuracy of the full model down to 100 tokens and leads lower input resolution at every matched latency from 24 ms.', alt: 'Macro Dice against measured latency for BALM, lower resolution and the full model' },
      { src: '/images/projects/balm-report-qualitative.webp', caption: 'Three validation patients. From left: FLAIR with the reference outline, the learned tumor prior, the 49 token groups BALM forms, and the errors of the full model, BALM and lower resolution. Pink marks false positives and cyan marks false negatives.', alt: 'Brain MRI slices with the learned tumor prior, BALM token groups and error maps' },
      { src: '/images/projects/balm-report-pipeline.webp', caption: 'BALM inside a frozen DINOv3 encoder. After block 0 the 225 tokens are reduced to an exact budget, blocks 1 to 11 run on the merged sequence, and the decoder receives the full 15 by 15 grid. Orange marks what BALM adds.', alt: 'Diagram of the BALM pipeline inside a DINOv3 encoder' },
      { src: '/images/projects/balm-report-errors.webp', caption: 'Where the errors are. BALM keeps the boundary error of the full model, the same distribution of errors around the tumor surface, and the same detection of mid-sized enhancing lesions.', alt: 'Bar charts of boundary token error, error distance and lesion detection' },
    ],
    links: [
      { label: 'Code', url: GH + '/BALM', kind: 'repo' },
      { label: 'Report', url: GH + '/BALM/blob/main/report.pdf', kind: 'external' },
      { label: 'Method and full results', url: GH + '/BALM/blob/main/docs/BALM.md', kind: 'external' },
      { label: 'BraTS', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'identity-certified-mri',
    name: 'Measured, or imagined? Certifying enhanced MRI',
    blurb:
      'A calibrated certificate for the finest detail in a generated MRI that belongs to the patient, tested with flow matching, on an unseen scanner vendor and in cardiac cine.',
    year: '2026',
    context: 'Independent research',
    family: 'medical',
    cover: '/images/projects/certified-brain.webp',
    tags: ['Generative models', 'Low-field MRI', 'Flow matching', 'Learn-then-test', 'IXI', 'ACDC', 'PyTorch'],
    problem:
      'Portable MRI at 64 mT brings imaging to the bedside, and generative models can make its images look like 3 T scans. Standard image metrics reward detail that looks right. A clinician needs to know whether that detail was measured in this patient or supplied by the population the model was trained on.',
    approach:
      'The starting point is a comparison published by Khole et al. (2026): set each enhanced scan against the same person at 3 T and against other people at 3 T. Detail that belongs to the patient agrees with the patient more than with other people, and detail drawn from the population agrees with both equally. My contribution is the step from measurement to certificate. I measure the difference one spatial scale at a time, separate patient detail from unrelated detail, and certify the finest scale at which the difference holds, with learn-then-test calibration on held-out subjects that controls the chance of a false certificate and is repeated for each scanner. Everything finer is replaced by the conservative estimate, so the detail on screen is detail the measurement supports.',
    outcome:
      'On real paired scans from 11 volunteers, patient identity in 64 mT images reaches 3.3 mm, in line with the 3 to 4 mm reported by Khole et al., against 1.6 mm in a simulation of the same acquisition. On 209 IXI brains degraded to a known limit of 3.2 mm, the certificate stopped at 3.1 mm from data alone, and certified rendering raised a posterior sampler from 22.19 to 24.01 dB PSNR and from 0.721 to 0.819 SSIM. The theory predicts identity correlations of 0.83 and 0.69 at the cutoff, and the experiment measures 0.84 and 0.73. A flow matching network with 10.8 million parameters, trained on simulated low-field input from Philips scanners, is certified to 2.2 mm, beyond the 3.2 mm acquisition limit. On an unseen GE scanner, recalibration on 31 subjects sets the limit at 2.6 mm, and the average of 8 samples leads a same-size U-Net in PSNR (26.75 against 26.49 dB) and LPIPS (0.083 against 0.100). False certificates stay at or below 3.6 percent across seven thresholds, against a limit of 5 percent. On 150 cardiac cine studies, the first five harmonics of the heartbeat are certified, and a flow matching model that reconstructs 24 phases from 8 lowers motion error by 7 percent against interpolation on 30 test patients.',
    learning:
      'Other people are a control group that every imaging dataset already contains. Using them turns a question about realism into a question about evidence.',
    metrics: [
      { label: 'Certified resolution', value: '3.1 mm', detail: 'designed limit 3.2 mm', highlight: true },
      { label: 'Certified rendering', value: '+1.8 dB', detail: 'PSNR, 22.19 to 24.01', highlight: true },
      { label: 'Real paired data', value: '64 mT / 3 T', detail: '11 volunteers' },
      { label: 'Flow matching', value: '2.2 mm', detail: '2.6 mm on an unseen GE scanner' },
    ],
    gallery: [
      { src: '/images/projects/certified-brain.webp', caption: 'Top: one region of one brain, enhanced by different methods. Bottom left: identity correlation at each spatial scale, with theory in gray. Bottom right: how much detail each method adds. The dashed line marks the designed resolution limit.', alt: 'Enhanced brain MRI with identity and power spectra' },
      { src: '/images/projects/certified-real-lowfield.webp', caption: 'Real portable MRI at 64 mT against the same volunteers at 3 T. Identity in the real scans ends at 3.3 mm; the simulated scan keeps it to 1.6 mm.', alt: 'Identity correlation for real and simulated low-field MRI' },
      { src: '/images/projects/certified-heart.webp', caption: 'The same measure along time in cardiac cine. Shaded harmonics of the heartbeat are certified as belonging to the patient.', alt: 'Identity and power by temporal harmonic of the cardiac cycle' },
    ],
    links: [
      { label: 'Khole et al., 2026', url: 'https://arxiv.org/abs/2609.36837', kind: 'paper' },
      { label: 'IXI dataset', url: 'https://brain-development.org/ixi-dataset/', kind: 'dataset' },
      { label: 'ACDC dataset', url: 'https://www.creatis.insa-lyon.fr/Challenge/acdc/', kind: 'dataset' },
    ],
  },
  {
    id: 'geometry-of-generalization',
    name: 'The geometry of generalization',
    blurb:
      'Four training runs on pediatric brain tumor MRI, held identical except for the loss and the optimizer, then read through the curvature of the loss surface rather than the leaderboard.',
    year: '2025',
    context: 'MAP 6197 Mathematical Introduction to Deep Learning',
    family: 'medical',
    cover: '/images/projects/geom-lambda-max.webp',
    tags: [
      'PyTorch',
      'Residual U-Net',
      'PyHessian',
      'SAM and Lion optimizers',
      'Surface loss',
      'BraTS-PEDs',
      'H100',
    ],
    problem:
      'Pediatric tumors are small, multifocal and texturally varied, and the background outnumbers the rarest tumor voxels by roughly 3500 to 1. At that ratio the descent direction is set almost entirely by background, so the minority class contributes a negligible perturbation. The usual response is to try a different optimizer or a boundary-aware loss and read the Dice that comes out, which says what happened but never why.',
    approach:
      'I ran four arms on identical seeds, splits and augmentations, varying only the objective and the update rule: Dice with cross entropy under AdamW as the baseline, the same plus a signed distance surface loss, that combination under Sharpness-Aware Minimization, and Dice with cross entropy under Lion. Five-fold cross-validation on an H100. Alongside the usual scores I took the Hessian spectrum with PyHessian at intervals through training, so each arm has a curvature record as well as an accuracy record.',
    outcome:
      'The surface loss traded volume for boundary: whole tumor Dice moved 85.9 to 84.9 percent while HD95 improved 8.05 to 6.84 mm, so it bought 1.21 mm of boundary fidelity for one point of overlap. The other two arms are explained by the geometry. Lion stayed at its initialization because the sign update discards the gradient magnitude that separates a rare tumor voxel from background. For Sharpness-Aware Minimization, the Hessian shows the mechanism: the top eigenvalue under the surface loss reached about 501, so the perturbation radius was wider than the valley it was meant to be smoothing and the step climbed out instead. A persistent negative Hessian trace puts the trajectory around saddle points rather than in a convex basin.',
    learning:
      'The most useful part was that every one of those conclusions is invisible in the Dice column. Two arms can post similar scores for entirely different reasons, and only the curvature separates them. It also produced a concrete proposal rather than an observation: bound the surface loss so its gradient cannot run away, scale the perturbation by weight magnitude, and introduce the geometric term only once the trajectory is already in a stable basin.',
    metrics: [
      { label: 'Boundary error', value: '6.84 mm', detail: 'HD95, from 8.05 mm', highlight: true },
      { label: 'Whole tumor Dice', value: '84.9%', detail: 'baseline 85.9%' },
      { label: 'Curvature spike', value: 'about 501', detail: 'top Hessian eigenvalue', highlight: true },
      { label: 'Class imbalance', value: '3500 to 1', detail: 'background to cystic' },
    ],
    gallery: [
      { src: '/images/projects/geom-lambda-max.webp', caption: 'Top Hessian eigenvalue through training. The spike to roughly 501 under the geometric loss is why Sharpness-Aware Minimization could not settle: the perturbation radius exceeded the width of the valley.', alt: 'Maximum Hessian eigenvalue per epoch for four training arms' },
      { src: '/images/projects/geom-trajectories.webp', caption: 'Training loss and validation Dice for all four arms. The Lion run never departs from its initialization.', alt: 'Optimization trajectories and validation Dice curves' },
      { src: '/images/projects/geom-class-imbalance.webp', caption: 'Voxel counts per class on a log scale. Background exceeds the cystic component by about 3500 to 1, which is what makes the descent direction almost entirely background.', alt: 'Log scale bar chart of class voxel counts' },
      { src: '/images/projects/geom-hessian-trace.webp', caption: 'Hessian trace across training. Persistent negative values place the trajectory near saddle points rather than inside a convex basin.', alt: 'Hessian trace per epoch for four training arms' },
      { src: '/images/projects/geom-landscape.webp', caption: 'Filter normalized loss surface. Small lesions sit in a visibly more concentric basin than large ones, which is the geometry behind the subgroup result.', alt: 'Two dimensional loss landscape contours' },
      { src: '/images/projects/geom-prediction.webp', caption: 'Prediction under the surface loss on a held-out subject.', alt: 'Segmentation prediction on a pediatric case' },
    ],
    links: [
      { label: 'BraTS-PEDs 2025', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'panoptic-melanoma',
    name: 'From nuclei to tissue',
    blurb:
      'Two specialized models rather than one shared backbone, aimed at putting individual nuclei back into the tissue context that gives them clinical meaning.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/panoptic-nuclei-sample.webp',
    tags: ['Mask R-CNN', 'ResNet50-FPN', 'DynUNet', 'PUMA', 'GeoJSON', 'PyTorch', 'Albumentations'],
    problem:
      'Tumor-infiltrating lymphocytes are a biomarker for immune checkpoint response in melanoma, and counting them is only the start. What matters is where they sit, since a lymphocyte inside the tumor and one in the surrounding stroma carry different meaning. That needs instance-level precision for nuclei and semantic context for tissue at the same time, and a single shared backbone has to compromise between the fine detail one needs and the long-range context the other does.',
    approach:
      'I split the problem rather than the backbone. Mask R-CNN with a ResNet50-FPN handles nuclei, with anchor sizes from 4 to 256 pixels and aspect ratios from 0.2 to 8.0 to match how varied nuclear shapes actually are, and a separate DynUNet handles the six tissue classes. Work ran on the PUMA melanoma dataset, patchified to 256 pixels at stride 128, with rare classes oversampled by inverse frequency because tumor nuclei alone are over 80 percent of instances. Five-fold cross-validation, scored with Panoptic Quality, Aggregated Jaccard Index and macro F1.',
    outcome:
      'The nuclei stage came out consistent across all five folds at a mean Panoptic Quality of 0.54, Aggregated Jaccard Index of 0.62 and macro F1 of 0.65, which places the AJI slightly ahead of the HoVer-Net figures reported on comparable data. Overlap with the dominant tumor class is strong, and the gap between the AJI and the Panoptic Quality shows where the next gains are, in the rarer categories. The nuclei stage is complete, and the tissue stage and the merge into a single panoptic mask are designed as the second phase.',
    learning:
      'Choosing two specialists over one generalist was the right call for a reason that is easy to state and easy to forget: the two tasks need features at different scales, and a shared trunk has to pick. I also came away with a much clearer sense of what class imbalance does to an instance metric, since oversampling moved the macro F1 far more than it moved the Dice.',
    metrics: [
      { label: 'Aggregated Jaccard', value: '0.62', detail: 'five-fold mean', highlight: true },
      { label: 'Panoptic Quality', value: '0.54' },
      { label: 'Macro F1', value: '0.65' },
      { label: 'Nuclei classes', value: '4', detail: 'tumor, TILs, other, background' },
    ],
    gallery: [
      { src: '/images/projects/panoptic-nuclei-sample.webp', caption: 'Input tile, ground truth and prediction on a held-out batch. Tumor nuclei are recovered with clean boundaries.', alt: 'Nuclei instance segmentation on a melanoma tile' },
      { src: '/images/projects/panoptic-fold-metrics.webp', caption: 'Panoptic Quality, Aggregated Jaccard Index and macro F1 for a single fold.', alt: 'Bar chart of three metrics for one fold' },
      { src: '/images/projects/panoptic-instance-mask.webp', caption: 'Intermediate instance mask from inference, before class assignment. Boundary separation is the part the AJI is measuring.', alt: 'Colored instance mask of nuclei' },
      { src: '/images/projects/panoptic-tissue-sample.webp', caption: 'The tissue stage on a held-out batch, the second phase of the panoptic pipeline.', alt: 'Tissue semantic segmentation sample' },
    ],
    links: [
      { label: 'Code', url: GH + '/From-Nuclei-to-Tissue-A-Panoptic-Approach-in-Melanoma-Histopathology', kind: 'repo' },
      { label: 'PUMA challenge', url: 'https://puma.grand-challenge.org/', kind: 'dataset' },
    ],
  },
  {
    id: 'sam-lora',
    name: 'Teaching a foundation model to see nuclei',
    blurb:
      'The Segment Anything Model knows what an object is but has never seen a cell nucleus. Adapting it with low-rank updates trains one percent of its weights and reaches 0.82 Dice.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/samlora-prediction.webp',
    tags: ['SAM ViT-H', 'LoRA', 'Histopathology', 'NuInsSeg', 'PyTorch'],
    problem:
      'SAM is trained on 11 million natural images and generalizes remarkably well, but H&E-stained tissue does not look like anything in that distribution. Nuclei are small, densely packed, and touch each other, which is exactly the case where a promptable segmenter tends to merge instances. Fully fine-tuning 643 million parameters on 665 histopathology images invites overfitting.',
    approach:
      'I froze the entire backbone and injected low-rank adapters into the attention projections, so gradients only ever reach 6.69 million parameters, just over one percent of the model. Training ran with five-fold cross-validation on NuInsSeg, 665 H&E-stained images, scored with Dice, Aggregated Jaccard Index and Panoptic Quality, since Dice alone leaves open whether two touching nuclei were separated or merged into one region.',
    outcome:
      'Average Dice 0.8233, AJI 0.6255 and Panoptic Quality 0.5724 across folds, with the strongest fold reaching 0.8529 Dice and 0.6808 AJI. The distance between the Dice and the AJI is the interesting part: finding nuclei and separating the ones that touch are two different problems, and only the second metric sees both.',
    learning:
      'Instance-level metrics tell a different story from pixel-level ones, and the pixel-level number on its own leaves out the distinction that matters clinically. It also made adaptation feel much less mysterious: most of what a foundation model needs in a new domain is a small correction, not a retraining.',
    metrics: [
      { label: 'Dice', value: '0.8233', highlight: true },
      { label: 'AJI', value: '0.6255', detail: 'instance separation' },
      { label: 'Panoptic Quality', value: '0.5724' },
      { label: 'Trainable weights', value: '1.04%', detail: '6.69M of 643.7M', highlight: true },
    ],
    gallery: [
      { src: '/images/projects/samlora-sample.webp', caption: 'An H&E-stained tile with its ground truth instance mask. Nuclei are small, densely packed and frequently touching, which is exactly the regime where a promptable segmenter merges neighbors.', alt: 'H&E-stained histopathology tile beside its ground truth mask' },
      { src: '/images/projects/samlora-prediction.webp', caption: 'Input tile, ground truth instances and prediction on a held-out fold.', alt: 'Nuclei segmentation prediction' },
      { src: '/images/projects/samlora-dice.webp', caption: 'Dice across folds and epochs.', alt: 'Dice curve' },
      { src: '/images/projects/samlora-aji.webp', caption: 'Aggregated Jaccard Index, which penalizes merged instances.', alt: 'AJI curve' },
      { src: '/images/projects/samlora-pq.webp', caption: 'Panoptic Quality across folds.', alt: 'PQ curve' },
    ],
    links: [
      { label: 'Code and report', url: `${GH}/Efficient-Fine-Tuning-of-SAM-with-LoRA`, kind: 'repo' },
      { label: 'NuInsSeg dataset', url: 'https://github.com/masih4/NuInsSeg', kind: 'dataset' },
      { label: 'Segment Anything', url: 'https://github.com/facebookresearch/segment-anything', kind: 'external' },
    ],
  },
  {
    id: 'unet3d-brats',
    name: 'Volumetric tumor segmentation, and why the spread matters',
    blurb:
      'A 3D U-Net trained with five-fold cross-validation on brain tumor MRI, where the spread of per-case scores turned out to carry far more information than the average.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/unet3d-prediction.webp',
    tags: ['3D U-Net', 'MONAI', 'BraTS', 'Cross-validation', 'SLURM'],
    problem:
      'Tumor subregions occupy a tiny fraction of a brain volume, and the three targets are nested: enhancing tumor inside tumor core inside whole tumor. A model can post a respectable average while the smallest and most clinically important region goes unrecovered.',
    approach:
      'A 3D U-Net implemented in MONAI, trained with five-fold cross-validation on GPU nodes through SLURM, with augmentation covering rotations, flips and additive noise, and a cyclic learning rate schedule. I logged per-case scores rather than only per-fold means, which is what made the next part visible.',
    outcome:
      'Average best whole tumor Dice of 0.6181 across folds. Per case, whole tumor averaged 0.6340 while enhancing tumor averaged 0.4524, and individual cases ranged from 0.08 to 0.84. The distribution is bimodal rather than tight, which is precisely what a single mean averages away.',
    learning:
      'This is where I started reporting distributions instead of averages, and it is the habit that carried straight into my thesis work. A mean that blends very strong cases with harder ones points to a different next step from one where every case scores alike, and only the distribution shows which it is.',
    metrics: [
      { label: 'Whole tumor Dice', value: '0.6181', detail: 'five-fold average', highlight: true },
      { label: 'Tumor core Dice', value: '0.4472' },
      { label: 'Enhancing tumor', value: '0.4524' },
      { label: 'Whole tumor HD95', value: '8.85 mm' },
    ],
    gallery: [
      { src: '/images/projects/unet3d-modalities.webp', caption: 'The four input modalities, FLAIR, T1w, T1gd and T2w, beside the ground truth mask. The tumor is legible in some channels and nearly invisible in others, which is the whole reason the input is multimodal.', alt: 'Four MRI modalities and the ground truth tumor mask' },
      { src: '/images/projects/unet3d-loss.webp', caption: 'Training loss per fold. It falls from about 0.77 to 0.36 by epoch 16, a 52 percent reduction, with a healthy optimization across all folds.', alt: 'Training loss curves across folds' },
      { src: '/images/projects/unet3d-prediction.webp', caption: 'Prediction against ground truth on a held-out fold.', alt: 'Tumor segmentation prediction' },
      { src: '/images/projects/unet3d-samples.webp', caption: 'Sample volumes across the four MRI modalities.', alt: 'Multimodal MRI samples' },
      { src: '/images/projects/unet3d-dice.webp', caption: 'Dice for enhancing tumor, tumor core and whole tumor across folds.', alt: 'Dice across folds' },
      { src: '/images/projects/unet3d-hd95.webp', caption: 'Hausdorff distance, which is far less forgiving than Dice.', alt: 'HD95 across folds' },
    ],
    links: [
      { label: 'Code and report', url: `${GH}/3D-U-Net-for-Brain-Tumor-Segmentation`, kind: 'repo' },
      { label: 'BraTS', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'brats-attention',
    name: 'What attention gates actually buy you',
    blurb:
      'Standard U-Net against an attention-gated one on BraTS 2021, everything else held fixed. The Dice scores come out identical. The boundary error does not.',
    year: '2025',
    context: 'CAP 5610 Machine Learning',
    family: 'medical',
    cover: '/images/projects/attn-prediction.webp',
    tags: ['U-Net', 'Attention U-Net', 'MONAI', 'PyTorch', 'BraTS 2021', 'Optuna', 'Weights and Biases', 'SLURM'],
    problem:
      'Attention gates are widely said to help segmentation by suppressing irrelevant background activations. That is easy to accept and harder to test, because published comparisons usually differ in data, augmentation and schedule at the same time as the architecture. On BraTS 2021 the difficulty is concentrated in one place: roughly 98 percent of voxels are background, so aggregate overlap can hide what happens at the boundary.',
    approach:
      'One pipeline trains either architecture from the same configuration file, over the same data loading, augmentation, schedule and logging, so the architecture is the only thing that differs between runs. Four modalities stacked into one tensor, volumes resized to 128 by 128 by 144, DiceFocalLoss with inverse frequency and dynamic per-batch class weighting, hyperparameters tuned with Optuna, five-fold cross-validation at 52 epochs per fold on two H100 GPUs, about ten hours a fold. Scored on Dice, sensitivity, Jaccard, HD95, precision and specificity rather than Dice alone. Joint project: I built the pipeline, the Attention U-Net and the visualizations, and my partner did the preprocessing, the Standard U-Net and the metrics.',
    outcome:
      'The two models are indistinguishable on overlap and clearly separated on boundary. Dice is identical to two decimals on all three regions, 0.82 enhancing, 0.86 core, 0.88 whole tumor, and so is Jaccard. HD95 is where the attention gates show up: 7.5 mm to 5.5 mm on enhancing tumor, 9 to 7 on core, 12 to 10 on whole tumor. Sensitivity improves slightly across the board and precision on tumor core goes 0.87 to 0.89, with whole tumor specificity at 0.9980 for the standard model and 0.9975 with attention.',
    learning:
      'Dice alone would have shown no difference between the two models. The gates buy boundary fidelity, which overlap is close to blind to, and boundary is the part a surgeon or a radiotherapy plan actually acts on. It is the same lesson my registration work keeps returning: pick the metric that can see the effect you are claiming, then report the ones that cannot alongside it.',
    metrics: [
      { label: 'HD95, whole tumor', value: '10 mm', detail: 'from 12 mm', highlight: true },
      { label: 'HD95, enhancing', value: '5.5 mm', detail: 'from 7.5 mm', highlight: true },
      { label: 'Dice, whole tumor', value: '0.88', detail: 'identical for both models' },
      { label: 'Background voxels', value: '98%', detail: 'the imbalance being fought' },
    ],
    gallery: [
      { src: '/images/projects/attn-prediction.webp', caption: 'Attention U-Net prediction against ground truth, fold 1, slice 77, with the four modalities above. The overlap is close for both models; the boundary is where they differ.', alt: 'Attention U-Net prediction compared with ground truth' },
      { src: '/images/projects/attn-modalities.webp', caption: 'A preprocessed BraTS 2021 scan: FLAIR, T1, T1ce and T2 beside the ground truth mask, labeled background, non-enhancing tumor, edema and enhancing tumor.', alt: 'Four MRI modalities beside the labeled ground truth mask' },
      { src: '/images/projects/attn-loss-std.webp', caption: 'Standard U-Net training loss across the five folds over 52 epochs, converging to roughly 0.06 to 0.08.', alt: 'Standard U-Net training loss curves' },
      { src: '/images/projects/attn-loss-attn.webp', caption: 'Attention U-Net training loss, converging to roughly 0.07 to 0.09. Both models optimize cleanly, which is what makes the boundary difference attributable to the gates rather than to training.', alt: 'Attention U-Net training loss curves' },
    ],
    links: [
      { label: 'Code', url: GH + '/BraTS-2021', kind: 'repo' },
      { label: 'BraTS 2021', url: 'https://www.kaggle.com/datasets/dschettler8845/brats-2021-task1', kind: 'dataset' },
    ],
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia from chest radiographs, and what recall reveals',
    blurb:
      'Transfer learning against training from scratch on chest X-rays, where per-class recall shows which way the model leans.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/pneumonia-predictions.webp',
    tags: ['ResNet-34', 'Transfer learning', 'Class imbalance', 'Chest X-ray'],
    problem:
      'The dataset is heavily skewed toward pneumonia cases, so a model can score well by leaning on the majority class. In a screening setting the asymmetry matters enormously: a missed pneumonia carries very different weight from a false alarm.',
    approach:
      'ResNet-34 trained two ways, once initialized from ImageNet weights and once from scratch, with everything else held constant. I reported per-class precision and recall alongside accuracy, plus confusion matrices and a gallery of the misclassified images.',
    outcome:
      'The pretrained model reached 82 percent test accuracy, with precision 0.96 and recall 0.55 on normal cases and precision 0.78 with recall 0.99 on pneumonia. Trained from scratch, recall on normal fell to 0.21 while pneumonia recall reached 1.00. Both models leaned heavily toward calling a case pneumonia, and the scratch model leaned further.',
    learning:
      'Looking at the misclassified images was worth more than any metric. Reading the individual cases is how you find out whether the model learned the pathology or the acquisition protocol.',
    metrics: [
      { label: 'Test accuracy', value: '82%', detail: 'pretrained', highlight: true },
      { label: 'Pneumonia recall', value: '0.99' },
      { label: 'Normal recall', value: '0.55', detail: 'where the model leans' },
      { label: 'Normal precision', value: '0.96' },
    ],
    gallery: [
      { src: '/images/projects/pneumonia-classes.webp', caption: 'Class distribution across the train, validation and test splits. The imbalance visible here is what the per-class recall later exposes, and what the headline accuracy hides.', alt: 'Bar chart of class distribution across dataset splits' },
      { src: '/images/projects/pneumonia-predictions.webp', caption: 'Test predictions with the model confidence.', alt: 'Chest X-ray predictions' },
      { src: '/images/projects/pneumonia-failures.webp', caption: 'Misclassified cases, the most informative view of what the model learned.', alt: 'Misclassified radiographs' },
      { src: '/images/projects/pneumonia-confusion.webp', caption: 'Confusion matrix showing the asymmetry between classes.', alt: 'Confusion matrix' },
      { src: '/images/projects/pneumonia-curves.webp', caption: 'Precision and recall through training.', alt: 'Precision recall curves' },
    ],
    links: [
      { label: 'Code and report', url: `${GH}/Pneumonia-Classification-using-ResNet-34`, kind: 'repo' },
    ],
  },
  {
    id: 'median-filter',
    name: 'A switching median filter for salt and pepper noise',
    blurb:
      'Written from scratch in MATLAB. A standard median filter blurs everything it touches; a switching one only intervenes where a pixel is actually corrupted.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/median-comparison.webp',
    tags: ['MATLAB', 'Nonlinear filtering', 'Impulse noise', 'SNR'],
    problem:
      'Salt and pepper noise replaces isolated pixels with extreme values. A plain median filter removes them, but it also rewrites every uncorrupted pixel in the image, so you trade noise for a loss of detail everywhere.',
    approach:
      'A switching median filter that first detects whether a pixel is an impulse and only replaces it if so, leaving clean pixels untouched. Tested across noise densities from 10 to 40 percent on multiple images, and at 40 percent I applied the filter recursively for ten iterations to see how SNR evolves.',
    outcome:
      'At 10 percent noise, where most pixels are still clean, the switching filter leads the standard median on both test images, 25.8 against 23.5 dB and 23.8 against 22.8 dB. At 40 percent noise, applying it recursively lifts SNR on the cameraman image from 12.3 to 21.0 dB in five passes, where it plateaus.',
    learning:
      'Detect first, then act. A filter that treats every pixel identically is throwing away the information that some of them were fine, and that principle turns up again in every weighted objective I have written since.',
    gallery: [
      { src: '/images/projects/median-iterations.webp', caption: 'SNR against iteration when the switching filter is applied recursively at 40 percent noise. The gain saturates after four to five passes, so more iterations stop buying anything.', alt: 'SNR versus iteration count for recursive filtering' },
      { src: '/images/projects/median-noise10.webp', caption: 'Original, corrupted and restored at 10 percent impulse noise.', alt: 'Median filter restoration at ten percent noise' },
      { src: '/images/projects/median-comparison.webp', caption: 'At 30 percent noise: corrupted input, standard median, switching median.', alt: 'Median filter comparison' },
      { src: '/images/projects/median-snr.webp', caption: 'SNR against iteration when the switching filter is applied recursively at 40 percent noise.', alt: 'Recursive SNR plot' },
      { src: '/images/projects/median-table.webp', caption: 'SNR comparison across noise densities.', alt: 'SNR comparison table' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Median-Filter`, kind: 'repo' }],
  },
  {
    id: 'wiener',
    name: 'Wiener deconvolution, and how much the assumption matters',
    blurb:
      'Restoring blurred images from scratch, then changing the assumed noise level and blur angle to measure how much each assumption is worth.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/wiener-comparison.webp',
    tags: ['MATLAB', 'Deconvolution', 'Fourier', 'Inverse problems'],
    problem:
      'Deblurring is an inverse problem, and inverse problems amplify noise. A direct inverse filter divides by the blur transfer function, which explodes wherever that function is near zero. The Wiener filter regularizes this using the signal to noise ratio, so the answer depends on a quantity you have to assume.',
    approach:
      'Implemented the filter directly with fspecial and psf2otf rather than calling a library routine, across average, Gaussian and motion blur, sweeping the noise term across four settings from 0.0001 to 0.1. Then two stress tests: sequential deblurring of average blur as two motion deblurs at right angles, and a deliberate mismatch where the filter is told the motion angle is 134 or 136 degrees when the truth is 135.',
    outcome:
      'The assumed noise level decides the result. On the 33-degree motion blur, PSNR runs from 11.9 to 19.8 dB as the noise term goes from 0.0001 to 0.1, while a one-degree error in the assumed angle moves it by about 2 dB at most.',
    learning:
      'This is the project that made regularization intuitive rather than formal. Every prior is a claim about the world, and the Wiener SNR term makes that unusually explicit: change your belief about the noise and you change the answer.',
    gallery: [
      { src: '/images/projects/wiener-comparison.webp', caption: 'Original, Gaussian blur, and the Wiener restoration.', alt: 'Wiener deblurring comparison' },
      { src: '/images/projects/wiener-table.webp', caption: 'PSNR and SSIM for every blur type, noise setting and restoration mode in one table. Reading down the noise settings shows how strongly the assumed noise level drives both metrics.', alt: 'Table of PSNR and SSIM across all restoration experiments' },
      { src: '/images/projects/wiener-average.webp', caption: 'Average blur at 9 by 9: blurred input, direct restoration and sequential restoration, all at a noise to signal setting of 0.0001.', alt: 'Average blur restoration comparison' },
      { src: '/images/projects/wiener-motion.webp', caption: 'Motion blur at 33 degrees and its restoration.', alt: 'Motion blur restoration' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Wiener-Filter`, kind: 'repo' }],
  },
  {
    id: 'compression',
    name: 'Fourier against Haar wavelets for compression',
    blurb:
      'Two transforms, the same images, compression ratios from 2 to 50. A direct look at what a basis choice actually buys you.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/compression-comparison.webp',
    tags: ['MATLAB', 'Fourier', 'Haar wavelets', 'Multiresolution'],
    problem:
      'Transform coding keeps the largest coefficients and discards the rest. Which coefficients are large depends entirely on the basis, and the two classical choices leave visibly different signatures.',
    approach:
      'Implemented both pipelines from scratch, including the Haar transform and its inverse at multiple decomposition levels, and compressed three standard images at ratios from 2 to 50 with SNR measured across the whole sweep.',
    outcome:
      'Haar leads on all three images, by 6 to 14 dB SNR at 2 to 1, and the curves draw together as the ratio approaches 50. At the same ratio the two look nothing alike. Fourier smears error globally as ringing around edges, since a discarded sinusoid affects the entire image. Haar concentrates error locally into blocks, since its basis functions have compact support.',
    learning:
      'Where your error goes is a property of your basis, not of your compression ratio. This is the intuition I use now to think about why a continuous field and a voxel lattice behave differently on the same anatomy.',
    gallery: [
      { src: '/images/projects/compression-comparison.webp', caption: 'Original against Fourier and Haar at 25 to 1 compression.', alt: 'Compression comparison' },
      { src: '/images/projects/compress-snr-lena.webp', caption: 'SNR across compression ratios.', alt: 'SNR against compression ratio' },
      { src: '/images/projects/compress-snr-cameraman.webp', caption: 'The same sweep on a second image.', alt: 'SNR sweep second image' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Image-Compression_Fourier-vs-Haar-Wavelets`, kind: 'repo' }],
  },
  {
    id: 'color-transfer',
    name: 'Color transfer between images',
    blurb:
      'Moving the palette of one photograph onto another by matching the mean and covariance of its colors.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/colour-transfer-1.webp',
    tags: ['MATLAB', 'SVD', 'Statistical matching'],
    problem:
      'Matching color channel by channel in RGB does not work, because the channels are strongly correlated and shifting one drags the others with it in ways that produce obvious artifacts.',
    approach:
      'Following Xiao and Ma, treat each image as a cloud of points in RGB. The singular value decomposition of its covariance gives the decorrelated axes of that cloud, so the source is centered, rotated onto its own axes, rescaled to the spread of the target, then rotated and shifted into place, all as one 4 by 4 matrix.',
    outcome:
      'Clean palette transfer across seven source and target pairs, with the characteristic edge cases visible where the two images have very different tonal structure.',
    learning:
      'Choosing the right space to work in does most of the work, and a simple operation in the right basis outperforms an elaborate one elsewhere. A recurring theme.',
    gallery: [
      { src: '/images/projects/colour-transfer-1.webp', caption: 'Source, target and result.', alt: 'Color transfer example one' },
      { src: '/images/projects/colour-transfer-2.webp', caption: 'A second pair.', alt: 'Color transfer example two' },
      { src: '/images/projects/colour-transfer-3.webp', caption: 'A third pair.', alt: 'Color transfer example three' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Color-Transformations`, kind: 'repo' }],
  },
];
