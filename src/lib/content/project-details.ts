import { ProjectDetailType } from '@/lib/types/research';

/**
 * Every number here comes from the logs, reports or result tables committed in
 * the corresponding repository, and every image is output produced by that
 * project. Nothing is borrowed between cards.
 */

const GH = 'https://github.com/anirudhnbharadwaj';

export const projectDetails: ProjectDetailType[] = [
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
      'I froze the entire backbone and injected low rank adapters into the attention projections, so gradients only ever reach 6.69 million parameters, just over one percent of the model. Training ran with five fold cross validation on the PUMA melanoma dataset, scored with Dice, Aggregated Jaccard Index and Panoptic Quality, since Dice alone cannot tell you whether two touching nuclei were separated or merged into one blob.',
    outcome:
      'Average Dice 0.8233, AJI 0.6197 and Panoptic Quality 0.5724 across folds, with the best fold reaching 0.8512 Dice and 0.6743 AJI. The gap between the Dice and the AJI is the interesting part: the model finds nuclei reliably and separates adjacent ones less reliably.',
    learning:
      'Instance level metrics tell a different story from pixel level ones, and if you only report the pixel level number you will not notice the failure that matters clinically. It also made adaptation feel much less mysterious: most of what a foundation model needs in a new domain is a small correction, not a retraining.',
    metrics: [
      { label: 'Dice', value: '0.8233', highlight: true },
      { label: 'AJI', value: '0.6197', detail: 'instance separation' },
      { label: 'Panoptic Quality', value: '0.5724' },
      { label: 'Trainable weights', value: '1.04%', detail: '6.69M of 643.7M', highlight: true },
    ],
    gallery: [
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
    name: 'Volumetric tumour segmentation, and what a mean score hides',
    blurb:
      'A 3D U-Net trained with five fold cross validation on brain tumour MRI, where the average number turned out to be much less informative than the spread behind it.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/unet3d-prediction.webp',
    tags: ['3D U-Net', 'MONAI', 'BraTS', 'Cross validation', 'SLURM'],
    problem:
      'Tumour subregions occupy a tiny fraction of a brain volume, and the three targets are nested: enhancing tumour inside tumour core inside whole tumour. A model can post a respectable average while failing completely on the smallest and most clinically important region.',
    approach:
      'A 3D U-Net implemented in MONAI, trained with five fold cross validation on GPU nodes through SLURM, with augmentation covering rotations, flips and additive noise, and a cyclic learning rate schedule. I logged per case scores rather than only per fold means, which is what made the next part visible.',
    outcome:
      'Average best whole tumour Dice of 0.6181 across folds. Per case, whole tumour averaged 0.6340 while enhancing tumour averaged 0.4524, and individual cases ranged from 0.08 to 0.84. The distribution is bimodal rather than tight, which a single mean completely conceals.',
    learning:
      'This is where I started reporting distributions instead of averages, and it is the habit that carried straight into my thesis work. A model with a 0.63 mean that is really a mixture of confident successes and outright failures needs a different fix from one that is uniformly mediocre.',
    metrics: [
      { label: 'Whole tumour Dice', value: '0.6181', detail: '5 fold average', highlight: true },
      { label: 'Tumour core Dice', value: '0.4472' },
      { label: 'Enhancing tumour', value: '0.4524' },
      { label: 'Whole tumour HD95', value: '8.85 mm' },
    ],
    gallery: [
      { src: '/images/projects/unet3d-prediction.webp', caption: 'Prediction against ground truth on a held out fold.', alt: 'Tumour segmentation prediction' },
      { src: '/images/projects/unet3d-samples.webp', caption: 'Sample volumes across the four MRI modalities.', alt: 'Multi modal MRI samples' },
      { src: '/images/projects/unet3d-dice.webp', caption: 'Dice for enhancing tumour, tumour core and whole tumour across folds.', alt: 'Dice across folds' },
      { src: '/images/projects/unet3d-hd95.webp', caption: 'Hausdorff distance, which is far less forgiving than Dice.', alt: 'HD95 across folds' },
    ],
    links: [
      { label: 'Code and report', url: `${GH}/3D-U-Net-for-Brain-Tumor-Segmentation`, kind: 'repo' },
      { label: 'BraTS', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'brats-attention',
    name: 'Attention gates on multi modal tumour MRI',
    blurb:
      'A controlled comparison of a standard U-Net against an attention gated one on BraTS 2021, built as a reproducible pipeline rather than a notebook.',
    year: '2025',
    context: 'CAP 5610 Machine Learning',
    family: 'medical',
    tags: ['U-Net', 'Attention U-Net', 'BraTS 2021', 'Weights and Biases'],
    problem:
      'Attention gates are widely claimed to help segmentation by suppressing irrelevant background activations. Claims like that are easy to accept and harder to test, especially when two papers use different data, different augmentation and different schedules.',
    approach:
      'I built one pipeline that trains either architecture from the same configuration file, with the same data loading, augmentation, schedule and logging, so the only thing that differs between runs is the architecture. Experiment tracking through Weights and Biases, single command execution locally or through SLURM on a cluster.',
    outcome:
      'A clean side by side comparison on the BraTS 2021 dataset with everything except the architecture held fixed, and a codebase somebody else can actually rerun.',
    learning:
      'Building the harness before running the comparison is what makes the comparison mean anything. This was the first time I wrote the configuration and logging layer first and the model second, and I have not gone back.',
    links: [
      { label: 'Code', url: `${GH}/BraTS-2021`, kind: 'repo' },
      { label: 'BraTS 2021', url: 'https://www.kaggle.com/datasets/dschettler8845/brats-2021-task1', kind: 'dataset' },
    ],
  },
  {
    id: 'puma-panoptic',
    name: 'From nuclei to tissue, a panoptic view of melanoma',
    blurb:
      'Coupling instance level nuclei segmentation with semantic tissue segmentation, because assessing tumour infiltrating lymphocytes needs both at once.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    tags: ['Mask R-CNN', 'DynUNet', 'Panoptic segmentation', 'PUMA'],
    problem:
      'Counting lymphocytes is not enough on its own. What a pathologist needs to know is where those lymphocytes are relative to the tumour, which means you need instance identity for the nuclei and a semantic map of the tissue regions at the same time, over the same tile.',
    approach:
      'Two heads over the same data: a Mask R-CNN for nuclei instances and a DynUNet for tissue classes, with the outputs reconciled into a single panoptic view. Separate data loaders and loss formulations, since instance and semantic tasks want different supervision.',
    outcome:
      'A working panoptic pipeline over the PUMA melanoma dataset producing both maps and their intersection, which is the representation the downstream clinical question actually needs.',
    learning:
      'The clinical question determines the output representation, not the other way around. It is easy to pick a task because it is well posed in the literature and then discover it does not answer anything anyone asked.',
    links: [
      { label: 'Code', url: `${GH}/From-Nuclei-to-Tissue-A-Panoptic-Approach-in-Melanoma-Histopathology`, kind: 'repo' },
      { label: 'PUMA challenge', url: 'https://puma.grand-challenge.org/', kind: 'dataset' },
    ],
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia from chest radiographs, and the recall problem',
    blurb:
      'Transfer learning against training from scratch on chest X-rays, where the headline accuracy hides which class the model is willing to be wrong about.',
    year: '2025',
    context: 'CAP 5516 Medical Image Computing',
    family: 'medical',
    cover: '/images/projects/pneumonia-predictions.webp',
    tags: ['ResNet-34', 'Transfer learning', 'Class imbalance', 'Chest X-ray'],
    problem:
      'The dataset is heavily skewed toward pneumonia cases, so a model can score well by leaning on the majority class. In a screening setting the asymmetry matters enormously: a missed pneumonia is a very different failure from a false alarm.',
    approach:
      'ResNet-34 trained two ways, once initialised from ImageNet weights and once from scratch, with everything else held constant. I reported per class precision and recall alongside accuracy, plus confusion matrices and a gallery of the misclassified images.',
    outcome:
      'The pretrained model reached 82 percent test accuracy, with precision 0.96 and recall 0.55 on normal cases and precision 0.78 with recall 0.99 on pneumonia. Trained from scratch, recall on normal collapsed to 0.21 while pneumonia recall hit 1.00. Both models were essentially refusing to call anything normal, and the scratch model was worse about it.',
    learning:
      'Looking at the misclassified images was worth more than any metric. Reading the failures directly is how you find out whether the model has learned the pathology or the acquisition protocol.',
    metrics: [
      { label: 'Test accuracy', value: '82%', detail: 'pretrained', highlight: true },
      { label: 'Pneumonia recall', value: '0.99' },
      { label: 'Normal recall', value: '0.55', detail: 'the real weakness' },
      { label: 'Normal precision', value: '0.96' },
    ],
    gallery: [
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
      { src: '/images/projects/median-comparison.webp', caption: 'At 30 percent noise: corrupted input, standard median, switching median.', alt: 'Median filter comparison' },
      { src: '/images/projects/median-snr.webp', caption: 'SNR against iteration when the switching filter is applied recursively at 40 percent noise.', alt: 'Recursive SNR plot' },
      { src: '/images/projects/median-table.webp', caption: 'SNR comparison across noise densities.', alt: 'SNR comparison table' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Median-Filter`, kind: 'repo' }],
  },
  {
    id: 'wiener',
    name: 'Wiener deconvolution and the cost of a wrong assumption',
    blurb:
      'Restoring blurred images from scratch, then deliberately feeding the filter the wrong blur angle to see how gracefully it fails.',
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
      { src: '/images/projects/wiener-motion.webp', caption: 'Motion blur at 33 degrees and its restoration.', alt: 'Motion blur restoration' },
    ],
    links: [{ label: 'Code and report', url: `${GH}/Wiener-Filter`, kind: 'repo' }],
  },
  {
    id: 'compression',
    name: 'Fourier against Haar wavelets for compression',
    blurb:
      'Two transforms, the same images, compression ratios from 2 to 50. A direct look at what a basis choice actually costs you.',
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
      { src: '/images/projects/compression-snr-lena.webp', caption: 'SNR across compression ratios.', alt: 'SNR against compression ratio' },
      { src: '/images/projects/compression-snr-cameraman.webp', caption: 'The same sweep on a second image.', alt: 'SNR sweep second image' },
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
      'Clean palette transfer across seven source and target pairs, with the characteristic failure cases visible where the two images have very different tonal structure.',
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
