export const siteMeta = {
  name: 'Anirudh N Bharadwaj',
  role: 'Medical image analysis researcher',
  email: 'anirudhbharadwaj13@gmail.com',
  academicEmail: 'an517162@ucf.edu',
  location: 'Orlando, Florida',
  github: 'https://github.com/anirudhnbharadwaj',
  linkedin: 'https://www.linkedin.com/in/anirudhnbharadwaj-288116214',
  scholar: '',
  cv: '/Anirudh_Bharadwaj_CV.pdf',
};

export const hero = {
  eyebrow: 'Medical image analysis, implicit neural representations, deformable registration',
  title: 'Anirudh N Bharadwaj',
  tagline: 'I build continuous models of human anatomy, and then I try to prove them wrong.',
  description: [
    'I am a computer vision researcher finishing an M.S. at the University of Central Florida, working on how to represent the deformation between two human bodies as something continuous rather than as numbers parked on a voxel grid.',
    'My first author work is under review at NeurIPS 2026. The result I am most willing to be judged on is the experiment I built to falsify it, which succeeded, and made the paper better.',
  ],
  status: 'Applying for PhD positions starting 2027. Graduating December 2026.',
  quickFacts: [
    { label: 'Best benchmark rank', value: '1 of 9', detail: 'IXI atlas registration' },
    { label: 'Model size', value: '5.5M', detail: 'against 46.8M for the transformer baselines' },
    { label: 'Test cases', value: '115', detail: 'paired, statistically analysed' },
    { label: 'Components cut', value: '8', detail: 'after removal improved results' },
  ],
};

export const about = {
  title: 'About',
  paragraphs: [
    'I came to medical imaging from signal processing. My undergraduate degree was in electronics and communication engineering, which meant sampling theory, reconstruction and the question of what you can recover from an incomplete measurement. I did not know at the time that this was the entire foundation of the field I would end up in.',
    'Before graduate school I spent two years building medical device software: a real time binocular eye tracking engine running at 100 Hz for vestibular diagnosis, and the ISO 13485 calibration and quality control tooling around it. Working next to clinicians taught me something no paper had, which is that the distance between a method that works on curated data and a method somebody can use on a patient is enormous, and mostly invisible from inside a research group.',
    'Now I work on deformable registration, which is the problem of putting two anatomies into correspondence so that you can say what differs between them. It is quiet infrastructure. Every atlas, every morphometry study, every longitudinal disease trajectory rests on it.',
    'What I have learned to value most is not a benchmark number. It is designing the experiment that could destroy your own claim, running it properly, and reporting what it says. I did exactly that this year. The control group beat my model, I wrote it down, and the resulting work is considerably stronger than the version I set out to write.',
  ],
  currently: [
    'Finishing the CHAOS anisotropy study, where the hypothesis that survived my own falsification test is being tested properly.',
    'Learning cardiovascular anatomy, haemodynamics and the physics of X-ray angiography, because my results keep pointing toward problems where sampling is sparse and the physics is not optional.',
    'Reading about physics informed neural networks and sparse view reconstruction, which are the same inverse problem I already work on wearing different clothes.',
  ],
};

export const experience = [
  {
    role: 'Graduate Research Assistant',
    org: 'AI MIND Lab, University of Central Florida',
    location: 'Orlando, Florida',
    period: 'January 2026 to present',
    summary:
      'Continuous diffeomorphic image registration. First author on the resulting paper, currently under review at NeurIPS 2026.',
    points: [
      'Designed and implemented QueryPhi end to end: a 5.5M parameter model that decodes a coordinate continuous stationary velocity field with a modulated SIREN over a three level correlation pyramid, integrated by scaling and squaring.',
      'Built a benchmark harness placing thirteen competing methods behind a single interface with identical metrics, data splits and output schema, including ANTs-SyN, NiftyReg, LDDMM, uniGradICON, SynthMorph, TransMorph and the VoxelMorph family.',
      'Designed the attribution experiment that tested my own central claim, and reported that the matched lattice control beat my model on six of nine metrics on isotropic data.',
      'Built the first quantitative instrument for continuity in neural deformation fields: field continuity divergence, sub voxel anatomy gain, held out slice gain, super Nyquist energy, and a Jacobian convergence certificate.',
      'Automated a 150 run experiment matrix with deterministic job generation, SLURM array submission and resumability, plus four parallel Optuna studies of 160 trials each across 16 concurrent workers.',
      'Instrumented per cell GPU accounting, found that the queued plan would consume 92 percent of a shared 2,000 GPU hour account cap, and cut it to the 14 cells with demonstrated effect on a held out split.',
      'Found and fixed silent correctness bugs that would otherwise have reached publication, including a metric that scored 26 absent anatomical structures as perfect and a checkpoint loader that quietly produced randomly initialised models.',
    ],
    tags: ['PyTorch', 'SLURM', 'H100', 'Optuna', 'Statistics'],
  },
  {
    role: 'Research Assistant, Vision Language Model Evaluation',
    org: 'Center for Research in Computer Vision, UCF',
    location: 'Orlando, Florida',
    period: 'August 2025 to January 2026',
    summary:
      'Co-developed the VISTA benchmark for interaction aware spatio-temporal reasoning, accepted at the CVPR 2026 PVUW workshop.',
    points: [
      'Curated roughly 12,000 video and query pairs into a consistent schema for ingestion across model families with very different input conventions.',
      'Built the evaluation harness that runs 11 state of the art vision language models end to end, normalises their free form generative output and scores it automatically.',
      'Ran slice level failure analysis that exposed systematic spatio-temporal weaknesses hidden entirely by aggregate accuracy.',
    ],
    tags: ['Vision language models', 'Benchmark design', 'Evaluation'],
  },
  {
    role: 'Computer Vision Engineer, Medical Device Software',
    org: 'Equidor Medtech LLP',
    location: 'Bengaluru, India',
    period: '2023 to 2024',
    summary:
      'Built EquiCOG, a production real time oculomotor and vestibular analysis engine, and the regulated tooling around it.',
    points: [
      'Processed 100 Hz synchronised binocular sensor streams from embedded hardware with live filtering, artifact and dropout rejection, and derived motion metrics computed in real time.',
      'Shipped ISO 13485 compliant PyQt calibration and quality control tooling whose automated signal quality checks flag a bad acquisition while the patient is still present, cutting device setup time by about 25 percent.',
      'Built the hardware accelerated FFmpeg pipeline for synchronised video and signal logging, and authored traceable design and test documentation to regulatory standard.',
    ],
    tags: ['Real time', 'OpenCV', 'PyQt', 'ISO 13485', 'FFmpeg'],
  },
  {
    role: 'Research Intern, Signal and Data Analysis',
    org: 'Cyclops Medtech Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: '2022 to 2023',
    summary: 'Clinical time series analysis for vestibular diagnostics.',
    points: [
      'Analysed large scale clinical ocular movement time series and built cleaning, feature extraction and batch processing pipelines that replaced manual spreadsheet workflows.',
    ],
    tags: ['NumPy', 'Pandas', 'Signal processing'],
  },
];

export const education = [
  {
    degree: 'M.S. in Computer Vision',
    org: 'University of Central Florida',
    period: '2024 to December 2026',
    detail: 'GPA 3.91 / 4.00. Thesis on continuous diffeomorphic registration with implicit neural velocity fields.',
    courses: [
      'Medical Image Computing',
      'Advanced Computer Vision',
      'Machine Learning',
      'Mathematical Foundations of Deep Learning',
    ],
  },
  {
    degree: 'B.E. in Electronics and Communication Engineering',
    org: 'Visvesvaraya Technological University',
    period: '2019 to 2023',
    detail:
      'GPA 3.50 / 4.00. Sampling theory, reconstruction and projection geometry, which turned out to be the foundation for everything since.',
    courses: [
      'Digital Signal Processing',
      'Digital Image Processing',
      'Signals and Systems',
      'Data Structures and Algorithms',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Medical image analysis',
    items: [
      'Deformable and diffeomorphic registration',
      'Stationary velocity fields and scaling and squaring',
      'LDDMM and B-spline parameterisations',
      'Implicit neural representations, SIREN and FiLM modulation',
      'Segmentation: U-Net family, SwinUNETR, DynUNet, SAM',
      'Similarity metrics: LNCC, MIND-SSC, NGF, mutual information',
      'FreeSurfer, ANTs, NiftyReg, SimpleITK, MedPy',
      'NIfTI and DICOM handling',
    ],
  },
  {
    title: 'Modelling and mathematics',
    items: [
      'Differential geometry of deformations',
      'Jacobian determinants and log Jacobian dispersion',
      'Variational regularisation: diffusion, bending, kinetic energy, log barrier',
      'Optical flow and cost volume methods',
      'Fourier analysis and sampling theory',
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
      'Optuna',
      'Weights and Biases',
      'Multi GPU and distributed training',
      'Mixed precision',
      'LoRA and parameter efficient fine tuning',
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
      'Unit of analysis and power reasoning',
    ],
  },
  {
    title: 'Infrastructure',
    items: [
      'Linux',
      'HPC and SLURM job arrays',
      'GPU accounting and fair share budgeting',
      'Docker',
      'Dual H100 and A100 nodes',
      'Reproducible experiment tracking',
      'Regression checks on scientific results',
      'Git',
    ],
  },
  {
    title: 'Signals and devices',
    items: [
      'Real time 100 Hz embedded sensor pipelines',
      'Calibration and quality control tooling',
      'Digital signal processing',
      'OpenCV',
      'FFmpeg',
      'PyQt',
      'ISO 13485 documentation',
    ],
  },
];

export const seo = {
  title: 'Anirudh N Bharadwaj | Medical Image Analysis Researcher',
  description:
    'Medical image analysis researcher working on continuous neural representations of anatomy and deformation. First author on QueryPhi, under review at NeurIPS 2026.',
  keywords: [
    'Anirudh N Bharadwaj',
    'medical image analysis',
    'deformable registration',
    'diffeomorphic registration',
    'implicit neural representations',
    'SIREN',
    'QueryPhi',
    'computer vision researcher',
    'PhD applicant',
  ],
  url: 'https://anirudh-portfolio.vercel.app/',
};
