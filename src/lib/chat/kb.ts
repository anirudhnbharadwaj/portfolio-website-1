/**
 * Curated knowledge base for the site assistant.
 *
 * Every answer here is written by hand from verified results. The retrieval
 * engine only ever returns these strings, so the assistant cannot invent a
 * number. If it does not know something, it says so.
 */

export type KbEntry = {
  id: string;
  /** phrases a visitor might type; matched loosely */
  triggers: string[];
  /** extra weight terms, matched as whole words */
  keywords: string[];
  answer: string;
  followUps?: string[];
};

export const kb: KbEntry[] = [
  {
    id: 'who',
    triggers: ['who are you', 'who is anirudh', 'about you', 'introduce yourself', 'tell me about anirudh', 'hi', 'hello', 'hey'],
    keywords: ['who', 'about', 'introduce', 'hello', 'hi'],
    answer:
      "I am the assistant for Anirudh N Bharadwaj's site. Anirudh builds deep learning methods for 3D medical imaging, and graduated from the University of Central Florida on December 11, 2026, with an M.S. in Computer Vision and a GPA of 3.875 out of 4.00.\n\nThe work covers deformable registration (INR-Flow, first author, under review at IPMI 2027), generative MRI enhancement with certified detail, and efficient segmentation with foundation models (BALM). Anirudh is also a co-author of the VISTA benchmark at the CVPR 2026 PVUW workshop.\n\nBefore graduate school came two years building medical device software under ISO 13485.",
    followUps: ['What is INR-Flow?', 'What is BALM?', 'What is he looking for?'],
  },
  {
    id: 'inr-flow-what',
    triggers: ['what is inr-flow', 'inr flow', 'explain inr-flow', 'main research', 'thesis', 'main paper', 'ipmi', 'registration paper'],
    keywords: ['inrflow', 'inr', 'thesis', 'paper', 'ipmi'],
    answer:
      'INR-Flow is a deformable image registration model. Registration means finding the smooth spatial map that carries one scan onto another, which is how you compare anatomy across different people.\n\nIt encodes both scans with a shared CNN, builds a coarse-to-fine correlation pyramid, and decodes a stationary velocity field with a feature-modulated SIREN. Scaling and squaring turns that velocity into a diffeomorphic deformation. It has 5.5 million parameters and trains without labels.\n\nIt is the reference model in Disentangling the Drivers of Learned Deformable Medical Image Registration, a first-author paper under review at IPMI 2027, which works out how much of the accuracy comes from the network and how much from the training setup.',
    followUps: ['What are the results?', 'What drives accuracy in registration?', 'How does the architecture work?'],
  },
  {
    id: 'results',
    triggers: ['results', 'dice score', 'how good', 'benchmark', 'performance', 'accuracy', 'how well does it do', 'numbers'],
    keywords: ['dice', 'results', 'accuracy', 'performance', 'score'],
    answer:
      'On IXI atlas registration, INR-Flow reaches 0.761 Dice over 30 structures and 1.81 mm HD95. The strongest of eight retrained baselines, TransMorph-bspl, reaches 0.751 and 2.01 mm. INR-Flow wins 105 of 115 cases (p below 1e-20) with 5.5M parameters against 46.8M, and folds fewer than 0.001 percent of voxels.\n\nMoved to OASIS with no retraining, it reaches 0.783 and leads a matched U-Net by 0.014 Dice on 188 of 197 independent pairs.\n\nOn subject-to-subject registration it reaches 0.779 with no folded voxels, and the matched U-Net and TransMorph-bspl reach 0.784. Every method is scored in the same direction by the same code.',
    followUps: ['What drives accuracy in registration?', 'How does it generalize?', 'What is BALM?'],
  },
  {
    id: 'ood',
    triggers: ['generalize', 'generalize', 'out of distribution', 'ood', 'oasis', 'transfer', 'different dataset', 'domain shift'],
    keywords: ['oasis', 'ood', 'generalize', 'generalize', 'transfer', 'domain'],
    answer:
      'Every model in the study was moved to 394 OASIS scans with no retraining. INR-Flow reaches 0.783 Dice and the matched U-Net 0.770, so INR-Flow leads by 0.014 on 188 of 197 independent pairs, although the U-Net is slightly ahead on the training cohort. At least 82 percent of each difference is amortized, meaning it disappears once both models are refined for the specific pair.\n\nTransMorph with its published objective has the highest Dice there at 0.794 and folds in all 394 pairs. The study also repeats 28 ablations on the new cohort, and two of them reverse their verdict.',
    followUps: ['What is folding?', 'What drives accuracy in registration?'],
  },
  {
    id: 'drivers',
    triggers: [
      'what drives accuracy', 'what drives accuracy in registration', 'drivers', 'control', 'controlled study', 'does the backbone matter',
      'amortized', 'attainable', 'refinement', 'limitations', 'weakness', 'scope',
    ],
    keywords: ['drivers', 'drives', 'control', 'backbone', 'amortized', 'attainable', 'refinement', 'limitation', 'scope'],
    answer:
      'Mostly the training setup. Five backbones from 0.27 to 47 million parameters were trained with one objective, one deformation model and one schedule. They all land between 0.756 and 0.764 Dice on IXI atlas registration, and all pass the strongest published baseline. The same setup lifts VoxelMorph, ViT-V-Net and TransMorph by 0.021 to 0.082 Dice with no change to the networks.\n\nThe backbone acts mainly as an initialization. Refining every model per case removes 74 to 78 percent of the difference between backbones and leaves at most 0.0015 Dice. Proposition 2 of the paper makes that split exact.\n\nThe ranking of backbones depends on the setting. The matched U-Net leads slightly in-domain and on abdominal MR and CT, and INR-Flow leads on the unseen brain cohort. Each model is one full training run, and effects are read against a measured reference spread.',
    followUps: ['How does it generalize?', 'What are the results?', 'What is he working on now?'],
  },
  {
    id: 'current',
    triggers: [
      'current work', 'what is he working on', 'working on now', 'measured or imagined', 'identity', 'certification',
      'low-field', 'low-field mri', 'super resolution', 'generative', 'flow matching', 'enhancement',
    ],
    keywords: ['current', 'now', 'identity', 'certification', 'lowfield', 'generative', 'enhancement', 'flow', 'matching'],
    answer:
      'Certifying generated MRI. Generative models can make a portable 64 mT scan look like a 3 T scan, and a clinician needs to know which added detail was measured in this patient.\n\nThe method builds on a comparison by Khole et al. (2026), which sets each enhanced scan against the same person and against other people. Anirudh adds a calibrated certificate for the finest scale that still belongs to the patient, with a set limit on the error rate. On real paired scans of 11 volunteers, identity in 64 mT images reaches 3.3 mm. On 209 IXI brains the certificate stopped at 3.1 mm against a designed limit of 3.2 mm, and showing only certified detail raised a posterior sampler from 22.19 to 24.01 dB PSNR. It also carries over to cardiac cine, on 150 studies.\n\nWith a flow matching model trained on simulated low-field input, the certificate reaches 2.2 mm on Philips scanners and 2.6 mm on an unseen GE scanner after recalibration on 31 subjects. The next step is real paired low-field scans.',
    followUps: ['What is INR-Flow?', 'What is BALM?', 'What is he looking for?'],
  },
  {
    id: 'balm',
    triggers: ['what is balm', 'balm', 'blam', 'token merging', 'dinov3', 'efficient vit', 'boundary aware', 'faster transformer'],
    keywords: ['balm', 'blam', 'token', 'tokens', 'merging', 'dinov3', 'efficient'],
    answer:
      'BALM is boundary-aware token merging for vision transformers, applied to brain tumor segmentation with a frozen DINOv3 ViT-B/16.\n\nA linear probe with 769 parameters reads the first transformer block and predicts which tokens touch tumor. Those merge last, and everything else collapses into compact local groups. With 100 of 225 tokens it matches the full model on 187 validation patients, 0.8347 against 0.8346 macro Dice, at 1.45 times the speed. At equal measured latency from 24 ms it leads lower input resolution by 0.075 to 0.13 Dice, and it keeps the error rate at tumor boundaries at the level of the full model.\n\nAnirudh designed and built the method and the evaluation pipeline, within a team of four for CAP 6411 Computer Vision Systems. The code is on GitHub.',
    followUps: ['What is INR-Flow?', 'What are his skills?', 'What is he working on now?'],
  },
  {
    id: 'anisotropy',
    triggers: ['anisotropy', 'anisotropic', 'chaos', 'abdominal', 'ct registration'],
    keywords: ['anisotropy', 'anisotropic', 'chaos', 'abdominal', 'ct'],
    answer:
      'The registration study includes CHAOS, a benchmark with thick slice abdominal MR at roughly five to one anisotropy and abdominal CT. Each backbone is tuned separately there, with five-fold cross-validation split by subject.\n\nThe matched U-Net leads in all three settings, with 0.570 against 0.505 Dice on MR. Swapping the sinusoidal decoder of the coordinate network for a ReLU decoder recovers 0.058 Dice on 56 of 60 pairs, so the difference comes from the sine activation and not from coordinate networks as a class. There is a longer piece on this in the writing section.',
    followUps: ['What drives accuracy in registration?', 'What is folding?'],
  },
  {
    id: 'architecture',
    triggers: ['architecture', 'how does it work', 'model design', 'siren', 'network', 'technical details', 'how is it built'],
    keywords: ['architecture', 'siren', 'network', 'design', 'technical'],
    answer:
      'INR-Flow has four stages.\n\nFirst, a shared 3D CNN encoder builds a feature pyramid at strides 1, 2, 4 and 8, going 1 to 8 to 16 to 32 to 64 to 128 channels with InstanceNorm and LeakyReLU.\n\nSecond, a three level local cost volume in the style of PWC-Net and RAFT gives a coarse-to-fine velocity estimate with tanh bounded heads and deep supervision. The bounding is not cosmetic. Unbounded heads diverge, taking Dice from 0.41 to 0.02.\n\nThird, a modulated SIREN decoder with omega zero of 60 adds residual detail. Each coordinate gets its own FiLM modulation predicted from a 222 dimensional conditioning vector, sampled at the corresponded location rather than the query location. It is zero initialized so training starts exactly at the identity warp.\n\nFourth, scaling and squaring with ten squarings integrates the velocity field into a diffeomorphism. Because the decoder is a function of coordinates, it can be evaluated at any position.',
    followUps: ['What is the loss function?', 'What are the results?'],
  },
  {
    id: 'loss',
    triggers: ['loss function', 'objective', 'training loss', 'how is it trained', 'unsupervised', 'supervision'],
    keywords: ['loss', 'objective', 'training', 'unsupervised', 'supervision'],
    answer:
      'Fully unsupervised. Segmentation labels are used only for evaluation, and the Dice weight during training is exactly zero.\n\nThe core is local normalized cross correlation averaged over windows of 3, 5 and 9 voxels, with a diffusion regularizer on the velocity field. The ablations show that these two carry the accuracy.\n\nThe auxiliary terms are MIND-SSC similarity, an edge weighted normalized gradient field, a confidence weighted correspondence term, bending energy, kinetic energy, a negative Jacobian penalty, a log barrier on the Jacobian determinant, and deep supervision. The weights come from one Bayesian optimization and stay the same for all five backbones.',
    followUps: ['What is folding?', 'How does the architecture work?'],
  },
  {
    id: 'folding',
    triggers: ['what is folding', 'diffeomorphic', 'jacobian', 'topology', 'fold free', 'why does folding matter'],
    keywords: ['folding', 'fold', 'diffeomorphic', 'jacobian', 'topology'],
    answer:
      'A deformation folds when it maps two different points to the same place, meaning tissue passes through itself. You detect it through the Jacobian determinant of the warp: where that determinant is zero or negative, the deformation has locally collapsed or inverted.\n\nIt matters because a folded warp is anatomically meaningless. Tissue does not pass through itself. If you use a folded deformation to transfer a segmentation or measure how a structure changed, the result is not interpretable.\n\nIt also matters for benchmarking, because a method can buy higher Dice with aggressive deformations that fold. The registration study always reports accuracy and folding together, and its first proposition separates the folding a deformation model allows from the folding a voxel grid introduces.',
    followUps: ['What drives accuracy in registration?', 'What are the results?'],
  },
  {
    id: 'continuity',
    triggers: ['continuity', 'measure continuity', 'continuous field', 'prove continuous', 'instrument', 'sub voxel'],
    keywords: ['continuity', 'continuous', 'instrument', 'subvoxel'],
    answer:
      'Papers on implicit neural representations usually state that their field is continuous. Anirudh built instruments to measure it: how far the native field is from a trilinear resampling of itself, how much of its power sits above the voxel Nyquist frequency, and whether finite difference Jacobians converge to the analytic ones as the step shrinks. The relative error of the last one falls from 0.26 to 0.023, as it should for a differentiable field.\n\nThe measurements also showed that on 1 mm brain MRI the trained field is smooth, with almost all of its power below the Nyquist frequency. The writing section has the full piece.',
    followUps: ['What drives accuracy in registration?', 'What is INR-Flow?'],
  },
  {
    id: 'cost',
    triggers: ['speed', 'latency', 'how fast', 'inference time', 'efficiency', 'cost', 'expensive', 'compute'],
    keywords: ['speed', 'latency', 'fast', 'efficiency', 'cost', 'expensive'],
    answer:
      'INR-Flow is compact: 5.5M parameters against 46.8M for the strongest baseline. A full volume registration takes about 1.6 seconds on an RTX 4080. Grid networks run in 24 to 215 milliseconds on the same card.\n\nBALM is the project built for speed. It runs a DINOv3 segmentation model 1.45 times faster at the same validation Dice, and 1.63 times faster with 64 tokens at 0.829, measured on an RTX 4080 at 32 slices per batch and half precision.',
    followUps: ['What is BALM?', 'What are the results?'],
  },
  {
    id: 'phd',
    triggers: [
      'phd', 'applying', 'looking for', 'what is he looking for', 'what next', 'future', 'career', 'hiring', 'available',
      'position', 'why phd', 'motivation', 'job',
    ],
    keywords: ['phd', 'applying', 'position', 'career', 'future', 'available', 'hiring', 'job', 'role'],
    answer:
      'PhD positions and research roles in medical imaging and computer vision, starting in 2027. The M.S. was completed in December 2026.\n\nThe interests that run through the work are models that are physically constrained, calibrated uncertainty, reconstruction from incomplete measurements, and evidence that a result holds on scans from a new cohort. The current project, certifying which detail in a generated scan belongs to the patient, sits where those meet.\n\nThe about page has a longer piece on why a doctorate.',
    followUps: ['What is he working on now?', 'Why medical imaging?', 'How do I contact him?'],
  },
  {
    id: 'why-medical',
    triggers: [
      'why medical imaging', 'why anatomy', 'what motivates', 'passion', 'why this field', 'consciousness', 'brain',
    ],
    keywords: ['why', 'motivation', 'passion', 'anatomy', 'consciousness'],
    answer:
      'He came to it sideways, from electronics and communication engineering, which is mostly sampling and reconstruction. Then he built eye tracking hardware for vestibular diagnosis and the signal became a person.\n\nWhat caught him is that an MRI scan is a genuinely strange object. It is a map of where hydrogen nuclei sit and how fast they relax, and out of that you can see gray matter, white matter, a tumor, a ventricle enlarging over a decade. The physics has no idea it is describing a person, and the anatomy emerges anyway.\n\nHe started with brain MRI partly because of consciousness studies. He is careful about that, since much of the field is speculation, but the fact remains that there is an organ, it has structure, it varies enormously between people, and something about that structure produces the experience of being someone.\n\nRegistration is the humbler operation underneath all of that: putting two anatomies into correspondence so you can say what differs. There is a longer piece on this in the writing section of the site.',
    followUps: ['What is he looking for?', 'How do I contact him?'],
  },
  {
    id: 'vista',
    triggers: ['vista', 'video benchmark', 'vision language', 'vlm', 'cvpr'],
    keywords: ['vista', 'video', 'vlm', 'cvpr', 'benchmark'],
    answer:
      'VISTA is an interaction-aware benchmark for spatio-temporal reasoning in vision-language models, accepted at the CVPR 2026 PVUW workshop.\n\nThe concern behind it is that a model can score well on video question answering while never really reasoning about time, if questions can be answered from a single frame or from object co-occurrence statistics.\n\nAnirudh contributed to benchmark construction, curating roughly 12,000 video and query pairs into a consistent schema, and built the evaluation harness that runs 11 state-of-the-art models end to end, normalizes their free-form output and scores it automatically. Slicing results by interaction category exposed systematic spatio-temporal biases behind similar aggregate scores.',
    followUps: ['What is INR-Flow?', 'What else has he worked on?'],
  },
  {
    id: 'other-projects',
    triggers: ['other projects', 'what else', 'brats', 'tumor', 'tumor', 'segmentation', 'puma', 'histopathology', 'sam', 'lora'],
    keywords: ['projects', 'brats', 'tumor', 'tumor', 'puma', 'sam', 'lora', 'segmentation'],
    answer:
      'BALM, token merging for DINOv3, and the certification of enhanced MRI are the two newest. Ask about either by name.\n\nA few more worth knowing about, with the numbers taken from the logs in each repository.\n\nHe adapted the Segment Anything Model to nuclei segmentation on the NuInsSeg dataset using LoRA, freezing a 643.7-million-parameter backbone and training 6.69 million, just 1.04 percent of the weights. Dice 0.8233, Aggregated Jaccard Index 0.6255, Panoptic Quality 0.5724 across folds.\n\nOn volumetric brain tumor MRI he trained a 3D U-Net in MONAI with five-fold cross-validation, reaching 0.6181 average whole tumor Dice. Reporting per case rather than per fold revealed a bimodal distribution behind the mean.\n\nOn chest radiographs a pretrained ResNet-34 reached 82 percent test accuracy with 0.99 recall on pneumonia, and the per-class analysis shows how each model trades one class against the other.\n\nHe also has a set of from-scratch MATLAB implementations of classical image processing: Fourier against Haar wavelet compression, Wiener deconvolution including a deliberate blur angle mismatch, a switching median filter, and color transfer by distribution matching.',
    followUps: ['What is INR-Flow?', 'What are his skills?'],
  },
  {
    id: 'skills',
    triggers: ['skills', 'tools', 'what can he do', 'technologies', 'stack', 'programming', 'languages'],
    keywords: ['skills', 'tools', 'technologies', 'stack', 'programming'],
    answer:
      'Core stack is Python and PyTorch, with MONAI, Hugging Face, Optuna and Weights and Biases, on Linux and SLURM clusters with H100 and A100 nodes. Foundation models include DINOv3 and SAM, with LoRA adaptation and token merging, and generative work uses flow matching.\n\nDomain specific: deformable and diffeomorphic registration, stationary velocity fields and scaling and squaring, LDDMM and B-spline parameterizations, implicit neural representations, the U-Net and transformer segmentation families, similarity metrics including LNCC, MIND-SSC and NGF, plus FreeSurfer, ANTs, NiftyReg and SimpleITK.\n\nMathematics: differential geometry of deformations, variational regularization, cost volume and optical flow methods, Fourier and sampling theory, Hessian and loss landscape analysis.\n\nStatistics: exact paired tests, subject level bootstrap, Holm correction, Friedman and Nemenyi ranking, Wilson intervals, and learn-then-test calibration.\n\nAlso real-time signal work from the device years: 100 Hz embedded pipelines, OpenCV, FFmpeg, PyQt, and ISO 13485 documentation.',
    followUps: ['What is INR-Flow?', 'How do I contact him?'],
  },
  {
    id: 'infrastructure',
    triggers: ['engineering', 'infrastructure', 'slurm', 'cluster', 'reproducibility', 'gpu budget', 'baselines', 'harness'],
    keywords: ['infrastructure', 'slurm', 'cluster', 'reproducibility', 'gpu', 'harness', 'baselines'],
    answer:
      'A large part of the work was engineering rather than modeling.\n\nHe built a benchmark harness placing thirteen competing methods behind one interface with identical metrics, splits and output schema, including ANTs-SyN, NiftyReg, LDDMM, uniGradICON, SynthMorph, TransMorph and the VoxelMorph family, each with its own input convention and checkpoint layout.\n\nHe automated a 150 run experiment matrix with deterministic job generation, SLURM arrays, resumability, and a hard stop if one dataset is ever run with hyperparameters tuned on another.\n\nHe instrumented per cell GPU accounting, measured 42.8 GPU hours per ablation cell, found the queued plan would consume 92 percent of a shared 2,000 GPU hour account cap across thirteen people, and cut it to the 14 cells with demonstrated effect on a held-out split. That is an 82 percent reduction with no loss of evidence.\n\nHe also found silent correctness bugs, including a metric that scored 26 absent anatomical structures as perfect, inflating a reported Dice from a true 0.335 to 0.925.',
    followUps: ['What drives accuracy in registration?', 'What are his skills?'],
  },
  {
    id: 'contact',
    triggers: ['contact', 'email', 'reach', 'get in touch', 'hire', 'cv', 'resume', 'linkedin', 'github'],
    keywords: ['contact', 'email', 'cv', 'resume', 'linkedin', 'github', 'reach'],
    answer:
      'Email is anirudhbharadwaj13@gmail.com, or an517162@ucf.edu for academic matters.\n\nGitHub is github.com/anirudhnbharadwaj and LinkedIn is linkedin.com/in/anirudh-n-bharadwaj-288116214.\n\nThe CV is downloadable from the top of the home page. The IPMI 2027 manuscript is available on request while it is under review.',
    followUps: ['What is he looking for?', 'What is INR-Flow?'],
  },
  {
    id: 'education',
    triggers: ['education', 'degree', 'university', 'gpa', 'studied', 'ucf', 'masters'],
    keywords: ['education', 'degree', 'university', 'gpa', 'ucf', 'masters', 'studied'],
    answer:
      'M.S. in Computer Vision at the University of Central Florida, January 2025 to December 2026, GPA 3.875 out of 4.00. Graduated on December 11, 2026, academic advisor Dr. Niels Da Vitoria Lobo.\n\nCoursework: Medical Image Computing, Machine Learning, Image Processing, Computer Vision, 3D Computer Vision, Mathematical Introduction to Deep Learning, Advanced Computer Vision, Virtual Reality Engineering, Computer Vision Systems, and an Independent Study.\n\nIn Fall 2026 he was the graduate teaching assistant for CAP 4453 Robot Vision, the undergraduate computer vision course at UCF.\n\nBefore that, a B.E. in Electronics and Communication Engineering from Visvesvaraya Technological University in Bengaluru, 2019 to 2023, GPA 3.50 out of 4.00. Digital signal processing, digital image processing, signals and systems. He describes that undergraduate background as the foundation for everything since, because sampling theory and reconstruction from incomplete measurements are the same mathematics whether the measurement is a projection or a slice.',
    followUps: ['What is he looking for?', 'What is INR-Flow?'],
  },
];

export const suggestedQuestions = [
  'What is INR-Flow?',
  'What is BALM?',
  'What drives accuracy in registration?',
  'What is he working on now?',
  'What are the results?',
  'What is he looking for?',
  'Why medical imaging?',
];

export const fallbackAnswer =
  "I do not have a curated answer for that one, and I would rather say so than guess.\n\nI can speak to: INR-Flow and its results, what drives accuracy in registration, BALM token merging, certified MRI enhancement, the architecture and training objective, VISTA, the other projects, skills and background, and how to get in touch.\n\nFor anything else, email is anirudhbharadwaj13@gmail.com.";
