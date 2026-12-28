export const siteMeta = {
  name: 'Anirudh N Bharadwaj',
  role: 'Medical imaging and computer vision',
  email: 'anirudhbharadwaj13@gmail.com',
  academicEmail: 'an517162@ucf.edu',
  location: 'Orlando, Florida',
  github: 'https://github.com/anirudhnbharadwaj',
  linkedin: 'https://www.linkedin.com/in/anirudh-n-bharadwaj-288116214',
  cv: '/Anirudh_Bharadwaj_CV.pdf',
};

export const hero = {
  eyebrow: 'Medical imaging · deformable registration · generative MRI enhancement',
  title: 'Anirudh N Bharadwaj',
  tagline: 'Medical imaging models, and the evidence for why they work.',
  description: [
    'I build deep learning methods for 3D medical imaging: deformable registration, generative MRI enhancement, and efficient segmentation with foundation models. I hold an M.S. in Computer Vision from the University of Central Florida.',
    'My first-author paper, under review at IPMI 2027, introduces INR-Flow and establishes what drives accuracy in learned registration. INR-Flow outperforms the strongest of eight retrained baselines on 105 of 115 brain MRI cases, with 12 percent of its parameters.',
  ],
  quickFacts: [
    { label: 'IXI atlas registration', value: '105 / 115', detail: 'cases won against the strongest baseline' },
    { label: 'INR-Flow', value: '5.5M', detail: 'parameters, against 46.8M' },
    { label: 'Unseen cohort, OASIS', value: '188 / 197', detail: 'pairs ahead of a matched U-Net' },
    { label: 'BALM, vision transformer', value: '1.45×', detail: 'faster at the same validation Dice' },
  ],
};

/**
 * The short framing used on the home page. The full technical account lives
 * once, on the work page, so these two never restate each other.
 */
export const about = {
  title: 'Putting two anatomies into correspondence',
  paragraphs: [
    'Given two scans of different people, deformable registration finds the smooth, invertible map that carries one onto the other. What that map has to do in order to succeed is precisely the difference between those two bodies. Atlases, morphometry, longitudinal studies and label transfer all rest on it.',
    'Learned methods compute that map in a single forward pass, and each new one tends to change the network, the objective and the training schedule together. My work separates them. One objective, one deformation model and one protocol, held fixed across five networks from 0.27 to 47 million parameters, show what the training setup contributes and what the network contributes.',
  ],
  /** the one line that belongs beside the architecture figure, and nowhere else */
  method:
    'INR-Flow encodes both scans with a shared CNN, builds a coarse-to-fine correlation pyramid, and decodes a stationary velocity field with a feature-modulated SIREN. Scaling and squaring integrates that velocity into the deformation. The model has 5.5 million parameters and trains without segmentation labels.',
};

export const experience = [
  {
    role: 'Graduate Research Assistant, Medical Image Registration',
    org: 'AI MIND Lab, University of Central Florida',
    location: 'Orlando, Florida',
    period: 'January 2026 to December 2026',
    summary:
      'First author of a controlled study of learned deformable registration, under review at IPMI 2027, and designer of INR-Flow, the model at its center.',
    points: [
      'Designed and built INR-Flow, a 5.5M parameter model for diffeomorphic 3D brain MRI registration: a correlation pyramid, a feature-modulated SIREN decoder and scaling and squaring, trained without labels at full resolution.',
      'Outperformed the strongest of eight retrained baselines on 105 of 115 IXI cases (p < 1e-20), with 12 percent of its parameters.',
      'Compared five backbones from 0.27M to 47M parameters under one objective, dataset and schedule on IXI, CHAOS and zero-shot OASIS, with 28 ablations. The shared setup lifts three established models by 0.021 to 0.082 Dice.',
      'Derived an exact decomposition of any difference between two backbones into an amortized part and an attainable part, using per-case refinement that removes 74 to 78 percent of the spread.',
      'Built one benchmark harness and metric suite for thirteen methods, including ANTs-SyN, NiftyReg, LDDMM, uniGradICON, TransMorph, VoxelMorph and nnFormer, so every comparison is like for like.',
      'Ran more than 150 multi-GPU training runs on H100 and A100 nodes with SLURM, Optuna and Weights and Biases.',
    ],
    tags: ['PyTorch', 'Diffeomorphic registration', 'SIREN', 'SLURM', 'H100', 'Optuna'],
  },
  {
    role: 'Graduate Teaching Assistant, CAP 4453 Robot Vision',
    org: 'University of Central Florida',
    location: 'Orlando, Florida',
    period: 'Fall 2026',
    summary:
      'Teaching assistant to Dr. Niels Da Vitoria Lobo for Robot Vision, the undergraduate computer vision course at UCF.',
    points: [
      'Supported students through projective geometry, edge and region processing, motion, shading and texture, object detection and recognition, and convolutional networks.',
      'Held office hours, graded programming assignments, and helped students build and debug their first vision pipelines.',
    ],
    tags: ['Teaching', 'Computer vision', 'Projective geometry', 'CNNs'],
  },
  {
    role: 'Research Assistant, Vision-Language Evaluation',
    org: 'Center for Research in Computer Vision, UCF',
    location: 'Orlando, Florida',
    period: 'August 2025 to January 2026',
    summary:
      'Co-author on VISTA, an interaction-aware benchmark for spatio-temporal understanding in vision-language models, at the CVPR 2026 PVUW workshop.',
    points: [
      'Curated roughly 12,000 video and query pairs into one taxonomy that decomposes a clip into entities, their actions, and the relations between them.',
      'Built the harness that runs 11 state-of-the-art vision-language models end to end, normalizes their free-form generative output, and scores it automatically.',
      'Ran the diagnostic breakdown that revealed systematic spatio-temporal biases behind similar aggregate scores.',
    ],
    tags: ['Vision-language models', 'Benchmark design', 'Evaluation'],
  },
  {
    role: 'Computer Vision Engineer (previously Consultant)',
    org: 'Equidor Medtech LLP',
    location: 'Bengaluru, India',
    period: 'June 2023 to December 2024',
    summary:
      'Built and shipped EquiCOG, a real-time binocular eye-tracking system for oculomotor and vestibular diagnosis, as regulated medical device software.',
    points: [
      'Processed 100 Hz synchronized sensor streams from embedded hardware in real time, with live filtering, artifact and dropout rejection, and derived motion metrics.',
      'Shipped ISO 13485-compliant calibration and quality control tooling whose automated checks verify an acquisition while the patient is still in the room, cutting device setup time by 25 percent.',
      'Built the hardware-accelerated FFmpeg pipeline for synchronized video and signal logging, and authored the traceable design and test documentation the standard requires.',
      'Worked side by side with clinicians, and learned what a method needs before somebody can use it on a patient.',
    ],
    tags: ['OpenCV', 'Real-time', 'PyQt', 'FFmpeg', 'ISO 13485'],
  },
  {
    role: 'Research Intern, Signal and Data Analysis',
    org: 'Cyclops Medtech Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: 'September 2022 to May 2023',
    summary:
      'Analyzed large-scale clinical ocular movement recordings and built the pipelines that replaced manual spreadsheet workflows.',
    points: [
      'Built cleaning, feature extraction and batch processing pipelines in NumPy and Pandas over device time series.',
      'Refined the vestibular diagnostic algorithms against real patient recordings rather than synthetic test signals.',
    ],
    tags: ['NumPy', 'Pandas', 'Signal processing', 'Time series'],
  },
];

export const education = [
  {
    degree: 'M.S. in Computer Vision',
    org: 'University of Central Florida',
    url: 'https://www.cs.ucf.edu/master-of-science-in-computer-vision/',
    period: 'January 2025 to December 2026',
    detail:
      'Graduated December 11, 2026, with a GPA of 3.875 out of 4.00. Thesis on the drivers of learned deformable medical image registration. Academic advisor Dr. Niels Da Vitoria Lobo.',
    courses: [
      'CAP 5516 Medical Image Computing',
      'CAP 5610 Machine Learning',
      'EEL 5820 Image Processing',
      'CAP 5415 Computer Vision',
      'CAP 6419 3D Computer Vision',
      'MAP 6197 Mathematical Introduction to Deep Learning',
      'CAP 6412 Advanced Computer Vision',
      'CAP 5115 Virtual Reality Engineering',
      'CAP 6908 Independent Study',
      'CAP 6411 Computer Vision Systems',
    ],
  },
  {
    degree: 'B.E. in Electronics and Communication Engineering',
    org: 'Visvesvaraya Technological University',
    url: 'https://vtu.ac.in/en/',
    period: '2019 to 2023',
    detail:
      'GPA 3.50 out of 4.00 (WES evaluation). Sampling theory, reconstruction and projection geometry, which turned out to be the foundation for everything since.',
    courses: [
      'Digital Signal Processing',
      'Digital Image Processing',
      'Signals and Systems',
      'Data Structures and Algorithms',
      'Computer Architecture',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Medical image analysis',
    items: [
      'Deformable and diffeomorphic registration',
      'Stationary velocity fields, scaling and squaring',
      'LDDMM and B-spline parameterizations',
      'Implicit neural representations, SIREN, FiLM modulation',
      'Segmentation: U-Net, Attention U-Net, 3D U-Net, SwinUNETR, DynUNet',
      'Foundation models: DINOv3, SAM, LoRA',
      'Low-field MRI and k-space degradation models',
      'Similarity metrics: LNCC, MIND-SSC, NGF, mutual information',
      'FreeSurfer, ANTs, NiftyReg, SimpleITK, MedPy, nibabel',
      'NIfTI and DICOM handling',
    ],
  },
  {
    title: 'Modeling and mathematics',
    items: [
      'Differential geometry of deformations',
      'Jacobian determinants, log Jacobian dispersion',
      'Variational regularization: diffusion, bending, kinetic energy, log barrier',
      'Cost volume and optical flow methods, PWC-Net and RAFT style',
      'Fourier analysis, sampling and reconstruction theory',
      'Wavelets, Haar and multiresolution decomposition',
      'Hessian spectrum and loss landscape analysis',
      'Heteroscedastic and Bayesian uncertainty modeling',
    ],
  },
  {
    title: 'Deep learning',
    items: [
      'PyTorch',
      'MONAI',
      'scikit-learn',
      'Optuna hyperparameter search',
      'Weights and Biases',
      'TensorBoard',
      'Multi-GPU and distributed training',
      'Mixed precision, gradient checkpointing',
      'LoRA and parameter-efficient fine-tuning',
      'Flow matching and posterior sampling',
      'Token merging for efficient ViTs',
      'Vision transformers, Swin, nnFormer, CoTr',
    ],
  },
  {
    title: 'Statistics and validation',
    items: [
      'Subject level bootstrap confidence intervals',
      'Exact paired sign and Wilcoxon tests',
      'Holm correction over pre-specified families',
      'Learn-then-test calibration',
      'Friedman and Nemenyi critical difference ranking',
      'Wilson intervals for rates',
      'Cochran-Armitage trend and logistic interaction tests',
      'Cross-validation and unit of analysis reasoning',
      'Ablation and attribution design',
    ],
  },
  {
    title: 'Languages and tooling',
    items: [
      'Python',
      'MATLAB',
      'C and C++',
      'TypeScript and JavaScript',
      'Bash and shell automation',
      'LaTeX',
      'Git and GitHub',
      'NumPy, SciPy, Pandas',
      'Matplotlib, Seaborn, Plotly',
      'OpenCV, scikit-image, Pillow',
      'Adobe Lightroom, Photoshop, Premiere Pro',
      'FFmpeg',
    ],
  },
  {
    title: 'Systems and infrastructure',
    items: [
      'Linux',
      'HPC and SLURM job arrays',
      'GPU accounting and fair share budgeting',
      'Docker',
      'Dual H100 and A100 nodes',
      'Reproducible experiment tracking',
      'Regression checks on scientific results',
      'Next.js, React and Tailwind',
      'Real-time 100 Hz embedded sensor pipelines',
      'PyQt, FFmpeg, ISO 13485 documentation',
    ],
  },
];

/**
 * The origin the site is actually served from.
 *
 * Falls back to localhost so a local build produces valid absolute URLs
 * rather than throwing on `new URL()`.
 */
function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, '');

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return 'http://localhost:3000';
}

export const seo = {
  title: 'Anirudh N Bharadwaj | Medical Imaging and Computer Vision',
  description:
    'Deep learning for 3D medical imaging. First author of INR-Flow and a controlled study of learned registration (under review, IPMI 2027), designer of BALM token merging, co-author of the VISTA benchmark (CVPR 2026 Workshop). M.S. in Computer Vision, UCF.',
  keywords: [
    'Anirudh N Bharadwaj',
    'medical image analysis',
    'deformable registration',
    'diffeomorphic registration',
    'implicit neural representations',
    'SIREN',
    'INR-Flow',
    'BALM',
    'token merging',
    'DINOv3',
    'flow matching',
    'low-field MRI enhancement',
    'VISTA benchmark',
    'computer vision',
  ],
  /* Canonical origin, used for metadataBase, Open Graph and the JSON-LD.
     A hardcoded guess here would put a wrong URL in every social preview and
     canonical tag, so it is read from the environment. Vercel supplies
     VERCEL_PROJECT_PRODUCTION_URL on its own, and NEXT_PUBLIC_SITE_URL wins
     if a custom domain is ever pointed at the site. */
  url: siteUrl(),
};
