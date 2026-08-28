export const siteMeta = {
  name: 'Anirudh N Bharadwaj',
  role: 'Medical imaging and computer vision',
  email: 'anirudhbharadwaj13@gmail.com',
  academicEmail: 'an517162@ucf.edu',
  location: 'Orlando, Florida',
  github: 'https://github.com/anirudhnbharadwaj',
  linkedin: 'https://www.linkedin.com/in/anirudhnbharadwaj-288116214',
  cv: '/Anirudh_Bharadwaj_CV.pdf',
};

export const hero = {
  eyebrow: 'Medical imaging · implicit neural representations · deformable registration',
  title: 'Anirudh N Bharadwaj',
  tagline: 'Anatomy as a continuous function, not a grid of numbers.',
  description: [
    'I am finishing an M.S. in Computer Vision at the University of Central Florida, where I work on how to represent the deformation between two human bodies. My first author paper, QueryPhi, replaces the fixed voxel lattice that almost every method uses to store that deformation with a field you can query at any coordinate.',
    'It ranks first of nine methods on the IXI brain benchmark while using a fraction of their parameters, stays diffeomorphic, and carries its advantage to a cohort it was never trained on.',
  ],
  quickFacts: [
    { label: 'IXI atlas benchmark', value: '1 of 9', detail: 'first place, 30 anatomical structures' },
    { label: 'Mean Dice', value: '0.7726', detail: 'against 0.7534 for the closest method' },
    { label: 'Model size', value: '5.5M', detail: '8.5 times smaller than the transformers' },
    { label: 'Folded voxels', value: '~0.0001%', detail: 'the deformation stays invertible' },
  ],
};

export const about = {
  title: 'What I work on',
  paragraphs: [
    'Deformable registration is the problem of putting two anatomies into correspondence. Given two scans of different people, you want the smooth, invertible map that carries one onto the other. Get it right and you can compare anatomy across a whole population, build atlases, follow a disease over years, or move a hand drawn segmentation from a labelled scan onto an unlabelled one.',
    'Almost every deep learning method answers it the same way: predict a displacement vector at every voxel of a fixed grid. That choice is so standard it is rarely argued for, and it quietly costs three things. The field only exists where the grid has nodes. Its spatial derivatives are piecewise constant, which matters because the Jacobian determinant is how you judge whether a deformation is physically possible. And the discretisation itself can produce warps that fold, meaning tissue passes through itself.',
    'QueryPhi does it differently. A modulated SIREN decodes the velocity field as a continuous function of coordinates, so you can ask what the deformation is anywhere, including between voxels, and differentiate it analytically. Scaling and squaring turns that velocity into a diffeomorphism. The whole model is 5.5 million parameters and trains without ever seeing a segmentation label.',
    'The follow up study asks where that continuity actually buys you something. The answer turns out to be sharp and testable: when voxels are strongly anisotropic, which is most of clinical MRI outside neuroimaging, a continuous parameterisation stays invertible where a lattice does not.',
  ],
};

export const experience = [
  {
    role: 'Graduate Teaching Assistant, CAP 4453 Robot Vision',
    org: 'University of Central Florida',
    location: 'Orlando, Florida',
    period: 'Fall 2026',
    summary:
      'Teaching assistant for Robot Vision under Dr. Niels Da Vitoria Lobo, the undergraduate computer vision course at UCF.',
    points: [
      'Support students through projective geometry, edge and region processing, motion, shading and texture, object detection and recognition, and the convolutional approach to vision.',
      'Hold office hours, grade programming assignments, and help students debug their first real vision pipelines, which is usually less about the algorithm than about what their data is actually doing.',
      'Explaining convolution and the image gradient to somebody encountering them for the first time has been the fastest way I have found to notice the gaps in my own understanding.',
    ],
    tags: ['Teaching', 'Computer vision', 'Projective geometry', 'CNNs'],
  },
  {
    role: 'Graduate Assistant, Medical Image Analysis',
    org: 'AI MIND Lab, University of Central Florida',
    location: 'Orlando, Florida',
    period: 'January 2026 to present',
    summary:
      'First author on QueryPhi, a continuous diffeomorphic registration model currently under review at NeurIPS 2026, and on the anisotropy study that followed it.',
    points: [
      'Designed and implemented QueryPhi end to end: a 5.5M parameter model that decodes a coordinate continuous stationary velocity field with a modulated SIREN over a three level correlation pyramid, integrated by scaling and squaring.',
      'Trained fully unsupervised on dual H100 nodes, with MIND-SSC, multi window local cross correlation and a confidence weighted correspondence objective. Segmentation labels are used only for scoring.',
      'Placed first of nine methods on IXI atlas registration at 0.7726 mean Dice, and transferred zero shot to OASIS with the best surface distance error in the comparison.',
      'Built the first quantitative instruments for continuity in neural deformation fields, since every paper in this line asserts continuity and none of them measure it.',
      'Wrote a benchmark harness placing thirteen competing methods behind one interface with identical metrics, splits and output schema, so the comparison is genuinely like for like.',
      'Automated a 150 run experiment matrix with deterministic job generation, SLURM arrays and resumability, plus four parallel Optuna studies of 160 trials across 16 concurrent workers.',
    ],
    tags: ['PyTorch', 'SIREN', 'Diffeomorphic registration', 'SLURM', 'H100', 'Optuna'],
  },
  {
    role: 'Graduate Assistant, Vision Language Evaluation',
    org: 'Center for Research in Computer Vision, UCF',
    location: 'Orlando, Florida',
    period: 'August 2025 to January 2026',
    summary:
      'Co-author on VISTA, an interaction aware benchmark for spatio-temporal understanding in vision language models, at the CVPR 2026 PVUW workshop.',
    points: [
      'Curated roughly 12,000 video and query pairs into one taxonomy that decomposes a clip into entities, their actions, and the relations between them.',
      'Built the harness that runs 11 state of the art vision language models end to end, normalises their free form generative output, and scores it automatically.',
      'Ran the diagnostic breakdown that exposed spatio-temporal biases which aggregate accuracy had completely concealed.',
    ],
    tags: ['Vision language models', 'Benchmark design', 'Evaluation'],
  },
  {
    role: 'Computer Vision Engineer',
    org: 'Equidor Medtech LLP',
    location: 'Bengaluru, India',
    period: '2023 to 2024',
    summary:
      'Built and shipped EquiCOG, a real time binocular eye tracking system for oculomotor and vestibular diagnosis, as regulated medical device software.',
    points: [
      'Processed 100 Hz synchronised sensor streams from embedded hardware in real time, with live filtering, artifact and dropout rejection, and derived motion metrics.',
      'Shipped ISO 13485 compliant calibration and quality control tooling whose automated checks flag a bad acquisition while the patient is still in the room rather than a week later, cutting device setup time by 25 percent.',
      'Built the hardware accelerated FFmpeg pipeline for synchronised video and signal logging, and authored the traceable design and test documentation the standard requires.',
      'Working next to clinicians taught me how large, and how invisible, the gap is between a method that works on curated data and one somebody can use on a patient.',
    ],
    tags: ['OpenCV', 'Real time', 'PyQt', 'FFmpeg', 'ISO 13485'],
  },
  {
    role: 'Research Intern, Signal and Data Analysis',
    org: 'Cyclops Medtech Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: '2022 to 2023',
    summary:
      'Analysed large scale clinical ocular movement recordings and built the pipelines that replaced manual spreadsheet workflows.',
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
    period: 'Spring 2025 to December 2026',
    detail:
      'GPA 3.889 out of 4.00. Advised by Dr. Niels Da Vitoria Lobo. Thesis on continuous diffeomorphic registration with implicit neural velocity fields.',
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
    period: '2019 to 2023',
    detail:
      'GPA 3.50 out of 4.00. Sampling theory, reconstruction and projection geometry, which I thought at the time was the dry part of the syllabus and which turned out to be the foundation for everything since.',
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
      'LDDMM and B-spline parameterisations',
      'Implicit neural representations, SIREN, FiLM modulation',
      'Segmentation: U-Net, Attention U-Net, 3D U-Net, SwinUNETR, DynUNet',
      'Foundation model adaptation: SAM, LoRA',
      'Similarity metrics: LNCC, MIND-SSC, NGF, mutual information',
      'FreeSurfer, ANTs, NiftyReg, SimpleITK, MedPy, nibabel',
      'NIfTI and DICOM handling',
    ],
  },
  {
    title: 'Modelling and mathematics',
    items: [
      'Differential geometry of deformations',
      'Jacobian determinants, log Jacobian dispersion',
      'Variational regularisation: diffusion, bending, kinetic energy, log barrier',
      'Cost volume and optical flow methods, PWC-Net and RAFT style',
      'Fourier analysis, sampling and reconstruction theory',
      'Wavelets, Haar and multiresolution decomposition',
      'Hessian spectrum and loss landscape analysis',
      'Heteroscedastic and Bayesian uncertainty modelling',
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
      'Multi GPU and distributed training',
      'Mixed precision, gradient checkpointing',
      'LoRA and parameter efficient fine tuning',
      'Vision transformers, Swin, nnFormer, CoTr',
    ],
  },
  {
    title: 'Statistics and validation',
    items: [
      'Subject level bootstrap confidence intervals',
      'Paired Wilcoxon signed rank tests',
      'Holm correction over pre-specified families',
      'Friedman and Nemenyi critical difference ranking',
      'Wilson intervals for rates',
      'Cochran-Armitage trend and logistic interaction tests',
      'Cross validation and unit of analysis reasoning',
      'Ablation and attribution design',
    ],
  },
  {
    title: 'Languages and tooling',
    items: [
      'Python',
      'MATLAB',
      'C and C++ fundamentals',
      'TypeScript and JavaScript',
      'Bash and shell automation',
      'LaTeX',
      'Git and GitHub',
      'NumPy, SciPy, Pandas',
      'Matplotlib, Seaborn, Plotly',
      'OpenCV, scikit-image, Pillow',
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
      'Real time 100 Hz embedded sensor pipelines',
      'PyQt, FFmpeg, ISO 13485 documentation',
    ],
  },
];

export const seo = {
  title: 'Anirudh N Bharadwaj | Medical Imaging and Computer Vision',
  description:
    'M.S. Computer Vision at UCF. First author on QueryPhi, a continuous diffeomorphic registration model under review at NeurIPS 2026, and co-author on the VISTA benchmark at CVPR 2026.',
  keywords: [
    'Anirudh N Bharadwaj',
    'medical image analysis',
    'deformable registration',
    'diffeomorphic registration',
    'implicit neural representations',
    'SIREN',
    'QueryPhi',
    'INR-Flow',
    'VISTA benchmark',
    'computer vision',
    'PhD applicant',
  ],
  url: 'https://anirudh-portfolio.vercel.app/',
};
