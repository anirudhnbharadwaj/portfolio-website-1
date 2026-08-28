import { ProjectDetailType } from '@/lib/types/research';

export const projectDetails: ProjectDetailType[] = [
  {
    id: 'brats-ped',
    name: 'Loss Landscape Forensics on Pediatric Brain Tumours',
    blurb:
      'A promising optimiser kept underperforming across four architectures. Instead of swapping it out, I went looking for why.',
    year: '2025',
    context: 'BraTS-PED 2025',
    tags: ['Hessian analysis', 'Optimisation', 'Class imbalance', 'PyTorch', 'MONAI'],
    problem:
      'The LION optimiser was beating Adam on plenty of published benchmarks, but on pediatric brain tumour segmentation it consistently underperformed across U-Net, U-Net++, Attention U-Net and SwinUNETR. Four architectures failing the same way is not a bug in any one of them.',
    approach:
      'I treated it as a diagnosis problem rather than a tuning problem. I measured the Hessian spectrum of the loss surface and looked at how the update rule interacted with it, rather than sweeping learning rates and hoping.',
    outcome:
      'The top Hessian eigenvalue sits around 501, meaning an extremely sharp, badly conditioned loss surface. LION updates using the sign of the gradient, which discards magnitude. Under severe class imbalance the rare tumour voxels contribute small but informative gradients, and sign based updates erase exactly that information. The optimiser was not weak, it was structurally mismatched to the loss geometry.',
    learning:
      'This is where I learned to prefer mechanism over benchmark. Knowing that an optimiser fails tells you to try another one. Knowing why it fails tells you which class of problems it will fail on next time, and that generalises.',
    metrics: [
      { label: 'Max Hessian eigenvalue', value: '~501', detail: 'sharp, ill conditioned surface', highlight: true },
      { label: 'Architectures tested', value: '4', detail: 'consistent failure across all' },
    ],
    links: [{ label: 'BraTS challenge', url: 'https://www.synapse.org/brats', kind: 'dataset' }],
    cover: '/images/loss-landscape.webp',
  },
  {
    id: 'brats-2021',
    name: 'Brain Tumour Segmentation in Multi Modal MRI',
    blurb:
      'Segmenting tumour tissue across four MRI modalities, where the thing you care about is a tiny fraction of the volume.',
    year: '2024',
    context: 'BraTS 2021',
    tags: ['3D U-Net', 'Attention U-Net', 'MONAI', 'Dual H100', 'Class imbalance'],
    problem:
      'Tumour subregions occupy a very small fraction of a brain volume. A model trained on a naive objective can score well by predicting almost nothing, and the small lesions that matter most clinically are exactly the ones that get missed.',
    approach:
      'Trained 3D U-Net and Attention U-Net on dual Tesla H100 nodes on the Newton cluster, with the loss engineered for the problem rather than taken off the shelf. DiceFocalLoss shifts weight onto hard, rare voxels, which is the whole game when the positive class is this sparse.',
    outcome:
      'Roughly 0.89 Dice for whole tumour with a 95th percentile Hausdorff distance of 10 mm. More useful than the number was learning how much of segmentation performance lives in the loss function rather than the architecture.',
    learning:
      'My first real experience of multi GPU cluster work, and my first encounter with the idea that a metric can be satisfied by a model that is not doing what you want. Both shaped everything after it.',
    metrics: [
      { label: 'Whole tumour Dice', value: '~0.89', highlight: true },
      { label: 'HD95', value: '10 mm' },
    ],
    links: [
      { label: 'Code', url: 'https://github.com/anirudhnbharadwaj/BraTS-2021', kind: 'repo' },
      {
        label: '3D U-Net implementation',
        url: 'https://github.com/anirudhnbharadwaj/3D-U-Net-for-Brain-Tumor-Segmentation',
        kind: 'repo',
      },
      { label: 'BraTS 2021', url: 'https://www.synapse.org/brats', kind: 'dataset' },
    ],
  },
  {
    id: 'puma',
    name: 'From Nuclei to Tissue: Panoptic Melanoma Histopathology',
    blurb:
      'Counting immune cells is only meaningful if you know which tissue they are sitting in. So the pipeline has to do both at once.',
    year: '2025',
    context: 'PUMA Challenge',
    tags: ['Mask R-CNN', 'DynUNet', 'Panoptic segmentation', 'Digital pathology'],
    problem:
      'Assessing tumour infiltrating lymphocytes requires two different kinds of segmentation simultaneously. You need instance level detection of individual nuclei, of which there can be thousands in one slide, and semantic segmentation of the tissue regions they sit inside. A lymphocyte in the tumour bed means something different from the same cell in surrounding stroma.',
    approach:
      'A panoptic pipeline coupling Mask R-CNN for nuclei instance segmentation with DynUNet for tissue semantic segmentation, so that every detected nucleus can be assigned a tissue context.',
    outcome:
      'Aggregated Jaccard index of 0.62 and F1 of 0.65 on nuclei, with tissue maps good enough to place each detection in context.',
    learning:
      'Scale is a first class design constraint. Working across four orders of magnitude, from a single nucleus to a whole slide, forces you to think about what resolution each question actually needs, which is the same instinct that later pushed me toward continuous representations.',
    metrics: [
      { label: 'Nuclei AJI', value: '0.62', highlight: true },
      { label: 'Nuclei F1', value: '0.65' },
    ],
    links: [
      { label: 'PUMA challenge', url: 'https://puma.grand-challenge.org/', kind: 'dataset' },
      {
        label: 'Code',
        url: 'https://github.com/anirudhnbharadwaj/From-Nuclei-to-Tissue-A-Panoptic-Approach-in-Melanoma-Histopathology',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'sam-lora',
    name: 'Parameter Efficient Adaptation of Segment Anything',
    blurb:
      'Foundation models are trained on natural images. Medical images are not natural images. Bridging that without retraining 600M parameters.',
    year: '2025',
    context: 'Foundation model adaptation',
    tags: ['SAM', 'LoRA', 'Transfer learning', 'PyTorch'],
    problem:
      'The Segment Anything Model is remarkable on everyday photographs and noticeably less so on medical scans, where the texture statistics, contrast and notion of an object boundary are all different. Full fine tuning is expensive and tends to destroy the general capability you wanted in the first place.',
    approach:
      'Low rank adaptation, injecting small trainable rank decomposition matrices into the attention layers while the pretrained weights stay frozen.',
    outcome:
      'Domain specific accuracy retained while training only a small fraction of the parameters, with the base model left intact.',
    learning:
      'Adaptation beats retraining far more often than the literature admits. This also gave me a concrete sense of how much of a large model is redundant for any single task.',
    links: [
      {
        label: 'Code',
        url: 'https://github.com/anirudhnbharadwaj/Efficient-Fine-Tuning-of-SAM-with-LoRA',
        kind: 'repo',
      },
      { label: 'Segment Anything', url: 'https://segment-anything.com/', kind: 'external' },
    ],
  },
  {
    id: 'equicog',
    name: 'EquiCOG: Real Time Oculomotor Analysis',
    blurb:
      'A medical device that had to work in a clinic, in front of a patient, with a clinician waiting.',
    year: '2023 to 2024',
    context: 'Equidor Medtech, production system',
    tags: ['Real time', '100 Hz', 'OpenCV', 'PyQt', 'ISO 13485', 'FFmpeg'],
    problem:
      'Vestibular and oculomotor diagnosis depends on tracking both eyes at high rate with genuine precision. Real acquisitions have blinks, dropouts, lighting changes and patients who move. A pipeline that only works on clean data is not a medical device.',
    approach:
      'Built the real time engine processing 100 Hz synchronised binocular streams from embedded hardware, with live filtering, artifact and dropout rejection, and derived motion metrics computed on the fly. Around it, PyQt calibration and quality control tooling with automated signal quality checks, plus a hardware accelerated FFmpeg pipeline for synchronised video and signal logging.',
    outcome:
      'Device setup time fell by about 25 percent, mostly because bad acquisitions were caught while the patient was still in the room instead of a week later during analysis. Shipped with ISO 13485 compliant documentation and traceable test records.',
    learning:
      'This is where the clinical instinct came from. A method that works offline on curated data and a method a clinician can actually use are separated by an enormous amount of unglamorous engineering, and that gap is where most research dies.',
    metrics: [
      { label: 'Sampling rate', value: '100 Hz', detail: 'binocular, synchronised' },
      { label: 'Setup time reduction', value: '25%', highlight: true },
      { label: 'Standard', value: 'ISO 13485', detail: 'medical device QMS' },
    ],
    links: [],
  },
  {
    id: 'classical',
    name: 'Classical Image Processing Foundations',
    blurb:
      'Before the networks: Fourier against wavelets, Wiener deconvolution, median filtering, colour transforms. Written from scratch in MATLAB.',
    year: '2022 to 2023',
    context: 'Undergraduate, Electronics and Communication Engineering',
    tags: ['MATLAB', 'Fourier', 'Wavelets', 'Wiener filter', 'DSP'],
    problem:
      'Understanding why an image processing operation works rather than which library function performs it.',
    approach:
      'Implemented image compression comparing Fourier and Haar wavelet bases, Wiener deconvolution for blur and noise, median filtering for impulse noise, and colour space transformations, all from first principles.',
    outcome:
      'A working intuition for sampling, aliasing, basis choice and the bias variance tradeoff in restoration, built by hand rather than imported.',
    learning:
      'This is quietly the most useful thing on this page. Sampling theory is why I care about anisotropic voxels, the Nyquist limit is why I can say whether a neural field carries information a grid cannot, and reconstruction from incomplete measurements is the same mathematics whether the measurement is a projection or a slice.',
    links: [
      {
        label: 'Fourier vs Haar wavelets',
        url: 'https://github.com/anirudhnbharadwaj/Image-Compression_Fourier-vs-Haar-Wavelets',
        kind: 'repo',
      },
      { label: 'Wiener filter', url: 'https://github.com/anirudhnbharadwaj/Wiener-Filter', kind: 'repo' },
      { label: 'Median filter', url: 'https://github.com/anirudhnbharadwaj/Median-Filter', kind: 'repo' },
      {
        label: 'Colour transformations',
        url: 'https://github.com/anirudhnbharadwaj/Color-Transformations',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia Classification from Chest Radiographs',
    blurb: 'An early project, and the first time a model of mine touched a clinical question.',
    year: '2023',
    context: 'ResNet-34 transfer learning',
    tags: ['ResNet-34', 'Transfer learning', 'Chest X-ray'],
    problem:
      'Classifying pneumonia from chest radiographs with a limited dataset, where a model can easily learn the scanner rather than the disease.',
    approach: 'Transfer learning from a ResNet-34 backbone with careful attention to how the data was split.',
    outcome: 'A working classifier, and a first encounter with the gap between accuracy and clinical usefulness.',
    learning:
      'Where the interest started. Being able to say something about a person from an image felt like a different kind of computing than anything I had done before.',
    links: [
      {
        label: 'Code',
        url: 'https://github.com/anirudhnbharadwaj/Pneumonia-Classification-using-ResNet-34',
        kind: 'repo',
      },
    ],
  },
];
