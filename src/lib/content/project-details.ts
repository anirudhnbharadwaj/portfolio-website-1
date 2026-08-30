import { ProjectDetailType } from '@/lib/types/research';

/**
 * Every number here comes from the logs, reports or result tables committed in
 * the corresponding repository, and every image is output produced by that
 * project. Nothing is borrowed between cards.
 */

const GH = 'https://github.com/anirudhnbharadwaj';

export const projectDetails: ProjectDetailType[] = [
  {
    id: 'geometry-of-generalization',
    name: 'The geometry of generalization',
    blurb:
      'Four training runs on paediatric brain tumor MRI, held identical except for the loss and the optimiser, then read through the curvature of the loss surface rather than the leaderboard.',
    year: '2025',
    context: 'MAP 6197 Mathematical Introduction to Deep Learning',
    family: 'medical',
    cover: '/images/projects/geom-lambda-max.webp',
    tags: [
      'PyTorch',
      'Residual U-Net',
      'PyHessian',
      'SAM and Lion optimisers',
      'Surface loss',
      'BraTS-PEDs',
      'H100',
    ],
    problem:
      'Paediatric tumors are small, multi focal and texturally varied, and the background outnumbers the rarest tumor voxels by roughly 3500 to 1. At that ratio the descent direction is set almost entirely by background, so the minority class contributes a negligible perturbation. The usual response is to try a different optimiser or a boundary aware loss and read the Dice that comes out, which says what happened but never why.',
    approach:
      'I ran four arms on identical seeds, splits and augmentations, varying only the objective and the update rule: Dice with cross entropy under AdamW as the baseline, the same plus a signed distance surface loss, that combination under Sharpness Aware Minimisation, and Dice with cross entropy under Lion. Five fold cross validation on an H100. Alongside the usual scores I took the Hessian spectrum with PyHessian at intervals through training, so each arm has a curvature record as well as an accuracy record.',
    outcome:
      'The surface loss traded volume for boundary: whole tumor Dice moved 85.9 to 84.9 percent while HD95 improved 8.05 to 6.84 mm, so it bought 1.21 mm of boundary fidelity for one point of overlap. Lion never left its initialisation, which the sign update explains directly, since projecting onto the hypercube discards the gradient magnitude that was the only thing separating a rare tumor voxel from background. Sharpness Aware Minimisation did not help either, and the Hessian says why: the top eigenvalue under the surface loss reached about 501, so the perturbation radius was wider than the valley it was meant to be smoothing and the step climbed out instead. A persistent negative Hessian trace puts the trajectory around saddle points rather than in a convex basin.',
    learning:
      'The most useful part was that every one of those conclusions is invisible in the Dice column. Two arms can post similar scores for entirely different reasons, and only the curvature separates them. It also produced a concrete proposal rather than an observation: bound the surface loss so its gradient cannot run away, scale the perturbation by weight magnitude, and introduce the geometric term only once the trajectory is already in a stable basin.',
    metrics: [
      { label: 'Boundary error', value: '6.84 mm', detail: 'HD95, from 8.05 mm', highlight: true },
      { label: 'Whole tumor Dice', value: '84.9%', detail: 'baseline 85.9%' },
      { label: 'Curvature spike', value: 'about 501', detail: 'top Hessian eigenvalue', highlight: true },
      { label: 'Class imbalance', value: '3500 to 1', detail: 'background to cystic' },
    ],
    gallery: [
      { src: '/images/projects/geom-lambda-max.webp', caption: 'Top Hessian eigenvalue through training. The spike to roughly 501 under the geometric loss is why sharpness aware minimisation could not settle: the perturbation radius exceeded the width of the valley.', alt: 'Maximum Hessian eigenvalue per epoch for four training arms' },
      { src: '/images/projects/geom-trajectories.webp', caption: 'Training loss and validation Dice for all four arms. The Lion run never departs from its initialisation.', alt: 'Optimisation trajectories and validation Dice curves' },
      { src: '/images/projects/geom-class-imbalance.webp', caption: 'Voxel counts per class on a log scale. Background exceeds the cystic component by about 3500 to 1, which is what makes the descent direction almost entirely background.', alt: 'Log scale bar chart of class voxel counts' },
      { src: '/images/projects/geom-hessian-trace.webp', caption: 'Hessian trace across training. Persistent negative values place the trajectory near saddle points rather than inside a convex basin.', alt: 'Hessian trace per epoch for four training arms' },
      { src: '/images/projects/geom-landscape.webp', caption: 'Filter normalised loss surface. Small lesions sit in a visibly more concentric basin than large ones, which is the geometry behind the subgroup result.', alt: 'Two dimensional loss landscape contours' },
      { src: '/images/projects/geom-prediction.webp', caption: 'Prediction under the surface loss on a held out subject.', alt: 'Segmentation prediction on a paediatric case' },
    ],
    links: [
      { label: 'BraTS-PEDs 2025', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'panoptic-melanoma',
    name: 'From nuclei to tissue',
    blurb:
      'Two specialised models rather than one shared backbone, aimed at putting individual nuclei back into the tissue context that gives them clinical meaning.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/panoptic-nuclei-sample.webp',
    tags: ['Mask R-CNN', 'ResNet50-FPN', 'DynUNet', 'PUMA', 'GeoJSON', 'PyTorch', 'Albumentations'],
    problem:
      'Tumor infiltrating lymphocytes are a biomarker for immune checkpoint response in melanoma, but counting them is not enough. What matters is where they sit, since a lymphocyte inside the tumor and one in the surrounding stroma carry different meaning. That needs instance level precision for nuclei and semantic context for tissue at the same time, and a single shared backbone has to compromise between the fine detail one needs and the long range context the other does.',
    approach:
      'I split the problem rather than the backbone. Mask R-CNN with a ResNet50-FPN handles nuclei, with anchor sizes from 4 to 256 pixels and aspect ratios from 0.2 to 8.0 to match how varied nuclear shapes actually are, and a separate DynUNet handles the six tissue classes. Work ran on the PUMA melanoma dataset, patchified to 256 pixels at stride 128, with rare classes oversampled by inverse frequency because tumor nuclei alone are over 80 percent of instances. Five fold cross validation, scored with Panoptic Quality, Aggregated Jaccard Index and macro F1.',
    outcome:
      'The nuclei stage came out consistent across all five folds at a mean Panoptic Quality of 0.54, Aggregated Jaccard Index of 0.62 and macro F1 of 0.65, which places the AJI slightly ahead of the HoVer-Net figures reported on comparable data. The gap between the AJI and the Panoptic Quality is the honest finding: overlap with the dominant tumor class is strong, and the rarer categories are where the remaining work is. The tissue stage and the merge into a single panoptic mask are specified and partly built, and stand as the next step rather than a finished result.',
    learning:
      'Choosing two specialists over one generalist was the right call for a reason that is easy to state and easy to forget: the two tasks need features at different scales, and a shared trunk has to pick. I also came away with a much clearer sense of what class imbalance does to an instance metric, since oversampling moved the macro F1 far more than it moved the Dice.',
    metrics: [
      { label: 'Aggregated Jaccard', value: '0.62', detail: 'five fold mean', highlight: true },
      { label: 'Panoptic Quality', value: '0.54' },
      { label: 'Macro F1', value: '0.65' },
      { label: 'Nuclei classes', value: '4', detail: 'tumor, TILs, other, background' },
    ],
    gallery: [
      { src: '/images/projects/panoptic-nuclei-sample.webp', caption: 'Input tile, ground truth and prediction on a held out batch. Tumor nuclei are recovered with clean boundaries; the rarer categories are where the remaining work sits.', alt: 'Nuclei instance segmentation on a melanoma tile' },
      { src: '/images/projects/panoptic-fold-metrics.webp', caption: 'Panoptic Quality, Aggregated Jaccard Index and macro F1 for a single fold.', alt: 'Bar chart of three metrics for one fold' },
      { src: '/images/projects/panoptic-instance-mask.webp', caption: 'Intermediate instance mask from inference, before class assignment. Boundary separation is the part the AJI is measuring.', alt: 'Coloured instance mask of nuclei' },
      { src: '/images/projects/panoptic-tissue-sample.webp', caption: 'The tissue stage on a held out batch, which is the part still in progress and the reason the panoptic merge is described rather than reported.', alt: 'Tissue semantic segmentation sample' },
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
      'The Segment Anything Model knows what an object is but has never seen a cell nucleus. Adapting it with low rank updates trains one percent of its weights and gets most of the way there.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/samlora-prediction.webp',
    tags: ['SAM', 'LoRA', 'Histopathology', 'PUMA', 'PyTorch'],
    problem:
      'SAM is trained on 11 million natural images and generalises remarkably well, but H&E stained tissue does not look like anything in that distribution. Nuclei are small, densely packed, and touch each other, which is exactly the case where a promptable segmenter tends to merge instances. Fully fine tuning 643 million parameters on a few hundred histopathology tiles would overfit immediately.',
    approach:
      'I froze the entire backbone and injected low rank adapters into the attention projections, so gradients only ever reach 6.69 million parameters, just over one percent of the model. Training ran with five fold cross validation on the PUMA melanoma dataset, scored with Dice, Aggregated Jaccard Index and Panoptic Quality, since Dice alone leaves open whether two touching nuclei were separated or merged into one region.',
    outcome:
      'Average Dice 0.8233, AJI 0.6197 and Panoptic Quality 0.5724 across folds, with the strongest fold reaching 0.8536 Dice and 0.6808 AJI. The gap between the Dice and the AJI is the interesting part: the model finds nuclei reliably and separates adjacent ones less reliably.',
    learning:
      'Instance level metrics tell a different story from pixel level ones, and the pixel level number on its own leaves out the distinction that matters clinically. It also made adaptation feel much less mysterious: most of what a foundation model needs in a new domain is a small correction, not a retraining.',
    metrics: [
      { label: 'Dice', value: '0.8233', highlight: true },
      { label: 'AJI', value: '0.6197', detail: 'instance separation' },
      { label: 'Panoptic Quality', value: '0.5724' },
      { label: 'Trainable weights', value: '1.04%', detail: '6.69M of 643.7M', highlight: true },
    ],
    gallery: [
      { src: '/images/projects/samlora-sample.webp', caption: 'An H&E stained tile with its ground truth instance mask. Nuclei are small, densely packed and frequently touching, which is exactly the regime where a promptable segmenter merges neighbours.', alt: 'H and E stained histopathology tile beside its ground truth mask' },
      { src: '/images/projects/samlora-prediction.webp', caption: 'Input tile, ground truth instances and prediction on a held out fold.', alt: 'Nuclei segmentation prediction' },
      { src: '/images/projects/samlora-dice.webp', caption: 'Dice across folds and epochs.', alt: 'Dice curve' },
      { src: '/images/projects/samlora-aji.webp', caption: 'Aggregated Jaccard Index, which penalises merged instances.', alt: 'AJI curve' },
      { src: '/images/projects/samlora-pq.webp', caption: 'Panoptic Quality across folds.', alt: 'PQ curve' },
    ],
    links: [
      { label: 'Code and report', url: `${GH}/Efficient-Fine-Tuning-of-SAM-with-LoRA`, kind: 'repo' },
      { label: 'PUMA challenge', url: 'https://puma.grand-challenge.org/', kind: 'dataset' },
      { label: 'Segment Anything', url: 'https://github.com/facebookresearch/segment-anything', kind: 'external' },
    ],
  },
  {
    id: 'unet3d-brats',
    name: 'Volumetric tumor segmentation, and why the spread matters',
    blurb:
      'A 3D U-Net trained with five fold cross validation on brain tumor MRI, where the spread of per case scores turned out to carry far more information than the average.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/unet3d-prediction.webp',
    tags: ['3D U-Net', 'MONAI', 'BraTS', 'Cross validation', 'SLURM'],
    problem:
      'Tumor subregions occupy a tiny fraction of a brain volume, and the three targets are nested: enhancing tumor inside tumor core inside whole tumor. A model can post a respectable average while the smallest and most clinically important region goes unrecovered.',
    approach:
      'A 3D U-Net implemented in MONAI, trained with five fold cross validation on GPU nodes through SLURM, with augmentation covering rotations, flips and additive noise, and a cyclic learning rate schedule. I logged per case scores rather than only per fold means, which is what made the next part visible.',
    outcome:
      'Average best whole tumor Dice of 0.6181 across folds. Per case, whole tumor averaged 0.6340 while enhancing tumor averaged 0.4524, and individual cases ranged from 0.08 to 0.84. The distribution is bimodal rather than tight, which is precisely what a single mean averages away.',
    learning:
      'This is where I started reporting distributions instead of averages, and it is the habit that carried straight into my thesis work. A 0.63 mean that is really a mixture of confident successes and near misses calls for a different fix from one that is uniformly middling.',
    metrics: [
      { label: 'Whole tumor Dice', value: '0.6181', detail: '5 fold average', highlight: true },
      { label: 'Tumor core Dice', value: '0.4472' },
      { label: 'Enhancing tumor', value: '0.4524' },
      { label: 'Whole tumor HD95', value: '8.85 mm' },
    ],
    gallery: [
      { src: '/images/projects/unet3d-modalities.webp', caption: 'The four input modalities, FLAIR, T1w, T1gd and T2w, beside the ground truth mask. The tumor is legible in some channels and nearly invisible in others, which is the whole reason the input is multi modal.', alt: 'Four MRI modalities and the ground truth tumor mask' },
      { src: '/images/projects/unet3d-loss.webp', caption: 'Training loss per fold. It falls from about 0.77 to 0.36 by epoch 16, a 52 percent reduction, so the optimisation itself was healthy even where the validation Dice was not.', alt: 'Training loss curves across folds' },
      { src: '/images/projects/unet3d-prediction.webp', caption: 'Prediction against ground truth on a held out fold.', alt: 'Tumor segmentation prediction' },
      { src: '/images/projects/unet3d-samples.webp', caption: 'Sample volumes across the four MRI modalities.', alt: 'Multi modal MRI samples' },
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
      'Standard U-Net against an attention gated one on BraTS 2021, everything else held fixed. The Dice scores come out identical. The boundary error does not.',
    year: '2025',
    context: 'CAP 5610 Machine Learning',
    family: 'medical',
    cover: '/images/projects/attn-prediction.webp',
    tags: ['U-Net', 'Attention U-Net', 'MONAI', 'PyTorch', 'BraTS 2021', 'Optuna', 'Weights and Biases', 'SLURM'],
    problem:
      'Attention gates are widely said to help segmentation by suppressing irrelevant background activations. That is easy to accept and harder to test, because published comparisons usually differ in data, augmentation and schedule at the same time as the architecture. On BraTS 2021 the difficulty is concentrated in one place: roughly 98 percent of voxels are background, so a model can look strong on aggregate overlap while getting the boundary wrong.',
    approach:
      'One pipeline trains either architecture from the same configuration file, over the same data loading, augmentation, schedule and logging, so the architecture is the only thing that differs between runs. Four modalities stacked into one tensor, volumes resized to 128 by 128 by 144, DiceFocalLoss with inverse frequency and dynamic per batch class weighting, hyperparameters tuned with Optuna, five fold cross validation at 52 epochs per fold on two H100 GPUs, about ten hours a fold. Scored on Dice, sensitivity, Jaccard, HD95, precision and specificity rather than Dice alone. Joint project: I built the pipeline, the Attention U-Net and the visualisations, and my partner did the preprocessing, the Standard U-Net and the metrics.',
    outcome:
      'The two models are indistinguishable on overlap and clearly separated on boundary. Dice is identical to two decimals on all three regions, 0.82 enhancing, 0.86 core, 0.88 whole tumor, and so is Jaccard. HD95 is where the attention gates show up: 7.5 mm to 5.5 mm on enhancing tumor, 9 to 7 on core, 12 to 10 on whole tumor. Sensitivity improves slightly across the board and precision on tumor core goes 0.87 to 0.89, with a small specificity cost on whole tumor, 0.9980 to 0.9975.',
    learning:
      'If the report had carried Dice alone, the honest conclusion would have been that attention gates do nothing here, and that conclusion would have been wrong. The gates buy boundary fidelity, which overlap is close to blind to, and boundary is the part a surgeon or a radiotherapy plan actually acts on. It is the same lesson my registration work keeps returning: pick the metric that can see the effect you are claiming, then report the ones that cannot alongside it.',
    metrics: [
      { label: 'HD95, whole tumor', value: '10 mm', detail: 'from 12 mm', highlight: true },
      { label: 'HD95, enhancing', value: '5.5 mm', detail: 'from 7.5 mm', highlight: true },
      { label: 'Dice, whole tumor', value: '0.88', detail: 'identical for both models' },
      { label: 'Background voxels', value: '98%', detail: 'the imbalance being fought' },
    ],
    gallery: [
      { src: '/images/projects/attn-prediction.webp', caption: 'Attention U-Net prediction against ground truth, fold 1, slice 77, with the four modalities above. The overlap is close for both models; the boundary is where they differ.', alt: 'Attention U-Net prediction compared with ground truth' },
      { src: '/images/projects/attn-modalities.webp', caption: 'A preprocessed BraTS 2021 scan: FLAIR, T1, T1ce and T2 beside the ground truth mask, labelled background, non enhancing tumor, edema and enhancing tumor.', alt: 'Four MRI modalities beside the labelled ground truth mask' },
      { src: '/images/projects/attn-loss-std.webp', caption: 'Standard U-Net training loss across the five folds over 52 epochs, converging to roughly 0.06 to 0.08.', alt: 'Standard U-Net training loss curves' },
      { src: '/images/projects/attn-loss-attn.webp', caption: 'Attention U-Net training loss, converging to roughly 0.07 to 0.09. Both models optimise cleanly, which is what makes the boundary difference attributable to the gates rather than to training.', alt: 'Attention U-Net training loss curves' },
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
      'Transfer learning against training from scratch on chest X-rays, where per class recall shows which way the model leans.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/pneumonia-predictions.webp',
    tags: ['ResNet-34', 'Transfer learning', 'Class imbalance', 'Chest X-ray'],
    problem:
      'The dataset is heavily skewed toward pneumonia cases, so a model can score well by leaning on the majority class. In a screening setting the asymmetry matters enormously: a missed pneumonia carries very different weight from a false alarm.',
    approach:
      'ResNet-34 trained two ways, once initialised from ImageNet weights and once from scratch, with everything else held constant. I reported per class precision and recall alongside accuracy, plus confusion matrices and a gallery of the misclassified images.',
    outcome:
      'The pretrained model reached 82 percent test accuracy, with precision 0.96 and recall 0.55 on normal cases and precision 0.78 with recall 0.99 on pneumonia. Trained from scratch, recall on normal fell to 0.21 while pneumonia recall reached 1.00. Both models leaned heavily toward calling a case pneumonia, and the scratch model leaned further.',
    learning:
      'Looking at the misclassified images was worth more than any metric. Reading the individual mistakes is how you find out whether the model learned the pathology or the acquisition protocol.',
    metrics: [
      { label: 'Test accuracy', value: '82%', detail: 'pretrained', highlight: true },
      { label: 'Pneumonia recall', value: '0.99' },
      { label: 'Normal recall', value: '0.55', detail: 'where the model leans' },
      { label: 'Normal precision', value: '0.96' },
    ],
    gallery: [
      { src: '/images/projects/pneumonia-classes.webp', caption: 'Class distribution across the train, validation and test splits. The imbalance visible here is what the per class recall later exposes, and what the headline accuracy hides.', alt: 'Bar chart of class distribution across dataset splits' },
      { src: '/images/projects/pneumonia-predictions.webp', caption: 'Test predictions with the model confidence.', alt: 'Chest X-ray predictions' },
      { src: '/images/projects/pneumonia-failures.webp', caption: 'Misclassified cases, which were more informative than the aggregate score.', alt: 'Misclassified radiographs' },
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
      'The switching filter preserves detail that the standard median destroys, and the gap widens as noise density rises. Recursive application at high density keeps improving SNR for several iterations before it plateaus.',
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
      'Restoring blurred images from scratch, then shifting the assumed blur angle by two degrees to measure how much that assumption is worth.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/wiener-comparison.webp',
    tags: ['MATLAB', 'Deconvolution', 'Fourier', 'Inverse problems'],
    problem:
      'Deblurring is an inverse problem, and inverse problems amplify noise. A naive inverse filter divides by the blur transfer function, which explodes wherever that function is near zero. The Wiener filter regularises this using the signal to noise ratio, so the answer depends on a quantity you have to assume.',
    approach:
      'Implemented the filter directly with fspecial and psf2otf rather than calling a library routine, across average, Gaussian and motion blur, sweeping the assumed SNR over four orders of magnitude. Then two stress tests: sequential deblurring of average blur as two motion deblurs at right angles, and a deliberate mismatch where the filter is told the motion angle is 134 or 136 degrees when the truth is 135.',
    outcome:
      'A clear picture of how restoration quality depends on an assumption you cannot measure, and how a two degree error in the assumed blur direction visibly degrades the result.',
    learning:
      'This is the project that made regularisation intuitive rather than formal. Every prior is a claim about the world, and the Wiener SNR term makes that unusually explicit: change your belief about the noise and you change the answer.',
    gallery: [
      { src: '/images/projects/wiener-comparison.webp', caption: 'Original, Gaussian blur, and the Wiener restoration.', alt: 'Wiener deblurring comparison' },
      { src: '/images/projects/wiener-table.webp', caption: 'PSNR and SSIM for every blur type, noise setting and restoration mode in one table. The mismatch rows are the interesting ones: a two degree error in the assumed motion angle is visible in both metrics.', alt: 'Table of PSNR and SSIM across all restoration experiments' },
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
      'Transform coding keeps the largest coefficients and discards the rest. Which coefficients are large depends entirely on the basis, and the two classical choices fail in visibly different ways.',
    approach:
      'Implemented both pipelines from scratch, including the Haar transform and its inverse at multiple decomposition levels, and compressed three standard images at ratios from 2 to 50 with SNR measured across the whole sweep.',
    outcome:
      'At the same ratio the two look nothing alike. Fourier smears error globally as ringing around edges, since a discarded sinusoid affects the entire image. Haar concentrates error locally into blocks, since its basis functions have compact support.',
    learning:
      'Where your error goes is a property of your basis, not of your compression ratio. This is the intuition I use now to think about why a continuous field and a voxel lattice fail differently on the same anatomy.',
    gallery: [
      { src: '/images/projects/compression-comparison.webp', caption: 'Original against Fourier and Haar at 25 to 1 compression.', alt: 'Compression comparison' },
      { src: '/images/projects/compress-snr-lena.webp', caption: 'SNR across compression ratios.', alt: 'SNR against compression ratio' },
      { src: '/images/projects/compress-snr-cameraman.webp', caption: 'The same sweep on a second image.', alt: 'SNR sweep second image' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Image-Compression_Fourier-vs-Haar-Wavelets`, kind: 'repo' }],
  },
  {
    id: 'colour-transfer',
    name: 'Colour transfer between images',
    blurb:
      'Moving the palette of one photograph onto another by matching distributions in a decorrelated colour space.',
    year: '2025',
    context: 'EEL 5820 Image Processing',
    family: 'signals',
    cover: '/images/projects/colour-transfer-1.webp',
    tags: ['MATLAB', 'Colour spaces', 'Statistical matching'],
    problem:
      'Matching colour channel by channel in RGB does not work, because the channels are strongly correlated and shifting one drags the others with it in ways that produce obvious artefacts.',
    approach:
      'Convert to a colour space where the axes are close to decorrelated, match the mean and standard deviation of each axis between source and target, then convert back. Implemented over reshaped pixel matrices in double precision.',
    outcome:
      'Clean palette transfer across seven source and target pairs, with the characteristic edge cases visible where the two images have very different tonal structure.',
    learning:
      'Choosing the right space to work in does most of the work, and a simple operation in a good basis beats an elaborate one in a bad basis. A recurring theme.',
    gallery: [
      { src: '/images/projects/colour-transfer-1.webp', caption: 'Source, target and result.', alt: 'Colour transfer example one' },
      { src: '/images/projects/colour-transfer-2.webp', caption: 'A second pair.', alt: 'Colour transfer example two' },
      { src: '/images/projects/colour-transfer-3.webp', caption: 'A third pair.', alt: 'Colour transfer example three' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Color-Transformations`, kind: 'repo' }],
  },
];
