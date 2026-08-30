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
      "I am the assistant for Anirudh N Bharadwaj's site. He is finishing an M.S. in Computer Vision at the University of Central Florida, graduating December 2026, with a GPA of 3.889 out of 4.00.\n\nHis work is on continuous neural representations of anatomy and deformation. He is first author on QueryPhi, currently under review at NeurIPS 2026, and a co-author on the VISTA benchmark at the CVPR 2026 PVUW workshop.\n\nBefore graduate school he spent two years building medical device software under ISO 13485.",
    followUps: ['What is QueryPhi?', 'What are the results?', 'What is he applying for?'],
  },
  {
    id: 'queryphi-what',
    triggers: ['what is queryphi', 'explain queryphi', 'main research', 'thesis', 'inr flow', 'what is inr-flow', 'main paper'],
    keywords: ['queryphi', 'thesis', 'inrflow', 'paper'],
    answer:
      'QueryPhi is a deformable image registration model. Registration means finding the smooth spatial warp that carries one scan onto another, which is how you compare anatomy across different people.\n\nMost deep learning methods store that warp as a displacement vector at every voxel of a fixed grid. QueryPhi instead predicts a stationary velocity field as a continuous function of coordinates, so you can ask for the deformation anywhere, not just at grid nodes. A modulated SIREN decodes the field over a three level correlation pyramid, and scaling and squaring turns the velocity into a diffeomorphism.\n\nIt is 5.5M parameters, trained fully unsupervised, and is under review at NeurIPS 2026. It was previously called INR-Flow, so some figures still carry that name.',
    followUps: ['What are the results?', 'How does the architecture work?', 'What is he working on now?'],
  },
  {
    id: 'results',
    triggers: ['results', 'dice score', 'how good', 'benchmark', 'performance', 'accuracy', 'how well does it do', 'numbers'],
    keywords: ['dice', 'results', 'accuracy', 'benchmark', 'performance', 'score'],
    answer:
      'On IXI atlas to subject registration, QueryPhi attains the highest mean Dice of all ten evaluated methods at 0.7726 over 30 FreeSurfer structures, with a 95 percent confidence interval of 0.769 to 0.776, against 0.7534 for TransMorph-bspl. It is best on every anatomy group and on boundary distance too, at 1.653 mm, using 5.51M parameters against 46.8M for the transformers.\n\nThe margin holds case by case. Paired Wilcoxon puts it above every baseline, including TransMorph-bspl at p equals 1.5e-8 and TransMorph at p equals 5.9e-13, and all nine baseline comparisons hold at p below 3e-8 after Holm correction.\n\nA Friedman and Nemenyi analysis over all ten methods and 115 cases gives it the best average rank at 1.77 against 1.81 for TransMorph-bspl.\n\nOn subject to subject registration it comes second at 0.7750, behind TransMorph-bspl at 0.7847 and ahead of everything else. That is stated plainly in the paper.',
    followUps: ['How does it generalise?', 'How does the architecture work?', 'What is he working on now?'],
  },
  {
    id: 'ood',
    triggers: ['generalise', 'generalize', 'out of distribution', 'ood', 'oasis', 'transfer', 'different dataset', 'domain shift'],
    keywords: ['oasis', 'ood', 'generalise', 'generalize', 'transfer', 'domain'],
    answer:
      'Transferred zero shot to OASIS, a different cohort with a different label protocol and no retraining at all, QueryPhi reaches 0.792 Dice with the best boundary error of all nine methods in that comparison at 1.502 mm, stays near fold free, and retains 91.1 percent of the published in domain ceiling.\n\nOne method, TransMorph, scores 0.008 higher on raw Dice. It pays for that with 0.86 percent folded voxels and 6.6 times the log Jacobian dispersion, meaning its deformations are not physically valid. So the honest framing is that QueryPhi has the best accuracy among the methods that stay topologically correct, not the best raw Dice.',
    followUps: ['What is folding?', 'What are the results overall?'],
  },
  {
    id: 'falsification',
    triggers: [
      'what went wrong', 'what did he get wrong', 'failure', 'control group', 'gridsvf', 'negative result',
      'falsification', 'did it work', 'criticism', 'weakness', 'limitations', 'honest',
    ],
    keywords: ['wrong', 'failed', 'gridsvf', 'control', 'negative', 'limitation', 'weakness', 'honest'],
    answer:
      'This is the part he considers most important.\n\nHis central claim was that the continuous representation is what produces the accuracy. To test it, he built GridSVF: an ordinary voxel lattice control matched on the loss, the integrator, the data, the schedule and even his own tuned hyperparameters. Only the representation differed.\n\nThe control won. Across a 35 cell, 115 case ablation it beat QueryPhi on six of nine metrics on isotropic data. The Dice difference was minus 0.0034 with a 95 percent confidence interval of minus 0.0039 to minus 0.0029, and QueryPhi won only 10 of 115 individual cases.\n\nHe checked both comfortable explanations. Not undertraining, since both runs were flat. Not a generalisation gap, since the grid reached a lower final training loss on his own objective.\n\nSo he reported it, cut eight of his own components that improved results when removed, and rewrote the claim from representation to objective and topology. He also retracted an earlier claim about effective receptive field after re-measuring it properly.',
    followUps: ['What claim survived?', 'Why did the grid win?', 'What did he learn?'],
  },
  {
    id: 'anisotropy',
    triggers: [
      'what claim survived', 'anisotropy', 'anisotropic', 'chaos', 'topology result', 'current work',
      'what is he working on', 'second paper', 'dose response',
    ],
    keywords: ['anisotropy', 'anisotropic', 'chaos', 'topology', 'survived', 'current'],
    answer:
      'This is an open direction rather than a finished result, and it belongs to the same paper rather than a separate one.\n\nThe continuous query in QueryPhi concerns the decoder output. The encoder and correlation pyramid still run at the training resolution, so the paper is explicit that robustness to different input voxel spacings, and to anisotropic acquisition, is not demonstrated. It is listed as a limitation.\n\nThat gap is the interesting part. A continuous field should help most where sampling is the binding constraint, and 1 mm isotropic brain MRI is generously sampled. Most clinical MRI outside neuroimaging is not: an abdominal sequence might be 1.5 mm in plane and 7 mm between slices.\n\nSo the work in progress uses the CHAOS benchmark, which holds both strongly anisotropic MR and near isotropic CT, making anisotropy a controlled dial inside one dataset with topology as the pre-specified endpoint. Early runs are encouraging and are not yet at the fidelity needed to make the claim.',
    followUps: ['What is folding?', 'What did he get wrong?'],
  },
  {
    id: 'architecture',
    triggers: ['architecture', 'how does it work', 'model design', 'siren', 'network', 'technical details', 'how is it built'],
    keywords: ['architecture', 'siren', 'network', 'design', 'technical'],
    answer:
      'Four stages.\n\nFirst, a shared 3D CNN encoder builds a feature pyramid at strides 1, 2, 4 and 8, going 1 to 8 to 16 to 32 to 64 to 128 channels with InstanceNorm and LeakyReLU.\n\nSecond, a three level local cost volume in the style of PWC-Net and RAFT gives a coarse to fine velocity estimate with tanh bounded heads and deep supervision. The bounding is not cosmetic. Unbounded heads diverge, taking Dice from 0.41 to 0.02.\n\nThird, a modulated SIREN decoder with omega zero of 60 adds residual detail. Each coordinate gets its own FiLM modulation predicted from a 222 dimensional conditioning vector, sampled at the corresponded location rather than the query location. It is zero initialised so training starts exactly at the identity warp.\n\nFourth, scaling and squaring with ten squarings integrates the velocity field into a diffeomorphism. Because the field is a function, the Jacobian is available analytically through autograd at any continuous coordinate.\n\nOne note: some older diagrams of this work show cross attention and Fourier encoding. Those came from a draft that turned out to be inaccurate and are not in the real model.',
    followUps: ['What is the loss function?', 'What are the results?'],
  },
  {
    id: 'loss',
    triggers: ['loss function', 'objective', 'training loss', 'how is it trained', 'unsupervised', 'supervision'],
    keywords: ['loss', 'objective', 'training', 'unsupervised', 'supervision'],
    answer:
      'Fully unsupervised. Segmentation labels are used only for evaluation, and the Dice weight during training is exactly zero.\n\nThe similarity terms are MIND-SSC, multi window local normalised cross correlation at windows 3, 5 and 9, and an edge based normalised gradient field.\n\nOn top of that sits a correspondence loss that is an explicit heteroscedastic maximum a posteriori estimator: a softmax matching distribution over the MIND cost volume, a Charbonnier penalty, and a learned precision weight of the form 1 over 1 plus sigma squared over sigma zero. That last term is what lets the model down weight coordinates where the image evidence is ambiguous, which is uncertainty quantification built into the objective.\n\nRegularisation is a log barrier on the Jacobian determinant, which is the term actually preventing folds, plus diffusion, bending and masked kinetic energy.',
    followUps: ['What is folding?', 'How does the architecture work?'],
  },
  {
    id: 'folding',
    triggers: ['what is folding', 'diffeomorphic', 'jacobian', 'topology', 'fold free', 'why does folding matter'],
    keywords: ['folding', 'fold', 'diffeomorphic', 'jacobian', 'topology'],
    answer:
      'A deformation folds when it maps two different points to the same place, meaning tissue passes through itself. You detect it through the Jacobian determinant of the warp: where that determinant is zero or negative, the deformation has locally collapsed or inverted.\n\nIt matters because a folded warp is anatomically meaningless. Tissue does not pass through itself. If you use a folded deformation to transfer a segmentation or measure how a structure changed, the result is not interpretable.\n\nIt also matters for benchmarking, because folding is a way to cheat. A method can buy higher Dice by producing aggressive deformations that fold. That is why his work reports accuracy and folding together on a Pareto plot rather than reporting Dice alone.',
    followUps: ['What claim survived?', 'What are the results?'],
  },
  {
    id: 'continuity',
    triggers: ['continuity', 'measure continuity', 'fcd', 'continuous field', 'prove continuous', 'instrument', 'sub voxel'],
    keywords: ['continuity', 'continuous', 'fcd', 'instrument', 'subvoxel'],
    answer:
      'Every implicit neural representation paper in this area asserts its field is continuous. None of them measure it. Building the measurement is the contribution he would defend hardest.\n\nField continuity divergence asks how far the model output differs from trilinear interpolation of the same field sampled on the training grid. For any genuine lattice method this is exactly zero by construction. For QueryPhi it is 0.013 on isotropic brain MRI and 0.044 on anisotropic abdominal MR.\n\nHeld out slice gain is cleaner: decimate the stack, register the decimated pair, and score only on the removed slices. That is real ground truth at coordinates no method saw.\n\nA Jacobian convergence certificate shows finite difference approaching autograd as the step shrinks, with relative error falling from 0.26 to 0.023.\n\nOne honest finding: super Nyquist spectral energy is about 4.6e-7, meaning the trained field is overwhelmingly smooth. So the claim that it carries high frequency detail a grid cannot represent is false, and the paper does not make it.',
    followUps: ['What did he get wrong?', 'What claim survived?'],
  },
  {
    id: 'cost',
    triggers: ['speed', 'latency', 'how fast', 'inference time', 'efficiency', 'cost', 'expensive', 'compute'],
    keywords: ['speed', 'latency', 'fast', 'efficiency', 'cost', 'gmacs', 'expensive'],
    answer:
      'Mixed, and he reports it that way.\n\nIt wins decisively on parameters: 5.5M against 46.8M for the transformer baselines, which is 8.5 times smaller.\n\nIt loses on compute. It is roughly eleven times more expensive in multiply accumulate operations than a grid CNN, and it is the slowest of the nine methods at inference, because a full volume query is expensive. Measured on an RTX 4080 it takes around 1.6 seconds against 24 to 215 milliseconds for grid methods.\n\nThe argument he makes is that training is a one time offline cost, inference is still under a second, and one field serves every resolution without retraining per protocol. He does not claim it is faster, because it is not.',
    followUps: ['What are the results?', 'What did he get wrong?'],
  },
  {
    id: 'phd',
    triggers: [
      'phd', 'applying', 'looking for', 'what next', 'future', 'career', 'hiring', 'available',
      'position', 'why phd', 'motivation',
    ],
    keywords: ['phd', 'applying', 'position', 'career', 'future', 'available'],
    answer:
      'He is applying for PhD positions starting in 2027, graduating December 2026.\n\nHis interest is moving toward problems where the sampling is sparse and the physics is not optional. His own results pushed him there: the continuous representation helps least on well sampled isotropic brain MRI and most where sampling is poor. That points at sparse view and limited angle reconstruction, undersampled acquisition, and anisotropic data generally, which is most of clinical imaging outside neuroimaging.\n\nThe three things he most wants to get good at are physically constrained modelling, calibrated uncertainty, and reconstruction from incomplete measurements. He is not attached to one organ or one modality.',
    followUps: ['Why medical imaging?', 'How do I contact him?'],
  },
  {
    id: 'why-medical',
    triggers: [
      'why medical imaging', 'why anatomy', 'what motivates', 'passion', 'why this field', 'consciousness', 'brain',
    ],
    keywords: ['why', 'motivation', 'passion', 'anatomy', 'consciousness'],
    answer:
      'He came to it sideways, from electronics and communication engineering, which is mostly sampling and reconstruction. Then he built eye tracking hardware for vestibular diagnosis and the signal became a person.\n\nWhat caught him is that an MRI scan is a genuinely strange object. It is a map of where hydrogen nuclei sit and how fast they relax, and out of that you can see grey matter, white matter, a tumor, a ventricle enlarging over a decade. The physics has no idea it is describing a person, and the anatomy emerges anyway.\n\nHe started with brain MRI partly because of consciousness studies. He is careful about that, since much of the field is speculation, but the fact remains that there is an organ, it has structure, it varies enormously between people, and something about that structure produces the experience of being someone.\n\nRegistration is the humbler operation underneath all of that: putting two anatomies into correspondence so you can say what differs. There is a longer piece on this in the writing section of the site.',
    followUps: ['What is he applying for?', 'How do I contact him?'],
  },
  {
    id: 'vista',
    triggers: ['vista', 'video benchmark', 'vision language', 'vlm', 'cvpr'],
    keywords: ['vista', 'video', 'vlm', 'cvpr', 'benchmark'],
    answer:
      'VISTA is an interaction aware benchmark for spatio-temporal reasoning in vision language models, accepted at the CVPR 2026 PVUW workshop.\n\nThe concern behind it is that a model can score well on video question answering while never really reasoning about time, if questions can be answered from a single frame or from object co-occurrence statistics.\n\nAnirudh contributed to benchmark construction, curating roughly 12,000 video and query pairs into a consistent schema, and built the evaluation harness that runs 11 state of the art models end to end, normalises their free form output and scores it automatically. Slicing results by interaction category exposed systematic weaknesses that aggregate accuracy hid completely.',
    followUps: ['What is QueryPhi?', 'What else has he worked on?'],
  },
  {
    id: 'other-projects',
    triggers: ['other projects', 'what else', 'brats', 'tumor', 'tumor', 'segmentation', 'puma', 'histopathology', 'sam', 'lora'],
    keywords: ['projects', 'brats', 'tumor', 'tumor', 'puma', 'sam', 'lora', 'segmentation'],
    answer:
      'A few worth knowing about, with the numbers taken from the logs in each repository.\n\nHe adapted the Segment Anything Model to nuclei segmentation on the PUMA melanoma dataset using LoRA, freezing a 643.7 million parameter backbone and training 6.69 million, just 1.04 percent of the weights. Dice 0.8233, Aggregated Jaccard Index 0.6197, Panoptic Quality 0.5724 across folds.\n\nOn volumetric brain tumor MRI he trained a 3D U-Net in MONAI with five fold cross validation, reaching 0.6181 average whole tumor Dice. Reporting per case rather than per fold revealed a bimodal distribution the mean concealed entirely, which is where he started reporting distributions instead of averages.\n\nOn chest radiographs a pretrained ResNet-34 reached 82 percent test accuracy, but per class recall showed both the pretrained and the from scratch model were effectively refusing to call anything normal.\n\nHe also has a set of from scratch MATLAB implementations of classical image processing: Fourier against Haar wavelet compression, Wiener deconvolution including a deliberate blur angle mismatch, a switching median filter, and colour transfer by distribution matching.',
    followUps: ['What is QueryPhi?', 'What are his skills?'],
  },
  {
    id: 'skills',
    triggers: ['skills', 'tools', 'what can he do', 'technologies', 'stack', 'programming', 'languages'],
    keywords: ['skills', 'tools', 'technologies', 'stack', 'programming'],
    answer:
      'Core stack is Python and PyTorch, with MONAI, Optuna and Weights and Biases, on Linux and SLURM clusters with H100 and A100 nodes.\n\nDomain specific: deformable and diffeomorphic registration, stationary velocity fields and scaling and squaring, LDDMM and B-spline parameterisations, implicit neural representations, the U-Net and transformer segmentation families, similarity metrics including LNCC, MIND-SSC and NGF, plus FreeSurfer, ANTs, NiftyReg and SimpleITK.\n\nMathematics: differential geometry of deformations, variational regularisation, cost volume and optical flow methods, Fourier and sampling theory, Hessian and loss landscape analysis.\n\nStatistics, which he treats as a first class skill: subject level bootstrap, paired non parametric tests, Holm correction, Wilson intervals, and interaction tests for dose response.\n\nAlso real time signal work from the device years: 100 Hz embedded pipelines, OpenCV, FFmpeg, PyQt, and ISO 13485 documentation.',
    followUps: ['What is QueryPhi?', 'How do I contact him?'],
  },
  {
    id: 'infrastructure',
    triggers: ['engineering', 'infrastructure', 'slurm', 'cluster', 'reproducibility', 'gpu budget', 'baselines', 'harness'],
    keywords: ['infrastructure', 'slurm', 'cluster', 'reproducibility', 'gpu', 'harness', 'baselines'],
    answer:
      'A large part of the work was engineering rather than modelling.\n\nHe built a benchmark harness placing thirteen competing methods behind one interface with identical metrics, splits and output schema, including ANTs-SyN, NiftyReg, LDDMM, uniGradICON, SynthMorph, TransMorph and the VoxelMorph family, each with its own input convention and checkpoint layout.\n\nHe automated a 150 run experiment matrix with deterministic job generation, SLURM arrays, resumability, and a hard failure if one dataset is ever run with another dataset tuned hyperparameters.\n\nHe instrumented per cell GPU accounting, measured 42.8 GPU hours per ablation cell, found the queued plan would consume 92 percent of a shared 2,000 GPU hour account cap across thirteen people, and cut it to the 14 cells with demonstrated effect on a held out split. That is an 82 percent reduction with no loss of evidence.\n\nHe also found silent correctness bugs, including a metric that scored 26 absent anatomical structures as perfect, inflating a reported Dice from a true 0.335 to 0.925.',
    followUps: ['What did he get wrong?', 'What are his skills?'],
  },
  {
    id: 'contact',
    triggers: ['contact', 'email', 'reach', 'get in touch', 'hire', 'cv', 'resume', 'linkedin', 'github'],
    keywords: ['contact', 'email', 'cv', 'resume', 'linkedin', 'github', 'reach'],
    answer:
      'Email is anirudhbharadwaj13@gmail.com, or an517162@ucf.edu for academic matters.\n\nGitHub is github.com/anirudhnbharadwaj and LinkedIn is linkedin.com/in/anirudhnbharadwaj.\n\nThe CV is downloadable from the top of this page. He is happy to share the full QueryPhi draft, including the appendices with the complete ablation and statistical protocol, on request. The preprint has been submitted to arXiv and is still processing, so there is no public link yet.',
    followUps: ['What is he applying for?', 'What is QueryPhi?'],
  },
  {
    id: 'education',
    triggers: ['education', 'degree', 'university', 'gpa', 'studied', 'ucf', 'masters'],
    keywords: ['education', 'degree', 'university', 'gpa', 'ucf', 'masters', 'studied'],
    answer:
      'M.S. in Computer Vision at the University of Central Florida, 2025 to December 2026, GPA 3.889 out of 4.00, academic advisor Dr. Niels Da Vitoria Lobo.\n\nCoursework: Medical Image Computing, Machine Learning, Image Processing, Computer Vision, 3D Computer Vision, Mathematical Introduction to Deep Learning, Advanced Computer Vision, Virtual Reality Engineering, Computer Vision Systems, and an Independent Study.\n\nHe is also a teaching assistant for CAP 4453 Robot Vision, the undergraduate computer vision course at UCF.\n\nBefore that, a B.E. in Electronics and Communication Engineering from Visvesvaraya Technological University in Bengaluru, 2019 to 2023, GPA 3.50 out of 4.00. Digital signal processing, digital image processing, signals and systems. He describes that undergraduate background as the foundation for everything since, because sampling theory and reconstruction from incomplete measurements are the same mathematics whether the measurement is a projection or a slice.',
    followUps: ['What is he applying for?', 'What is QueryPhi?'],
  },
];

export const suggestedQuestions = [
  'What is QueryPhi?',
  'What are the results?',
  'How does the architecture work?',
  'Why medical imaging?',
  'What is he applying for?',
  'What is he working on now?',
];

export const fallbackAnswer =
  "I do not have a curated answer for that one, and I would rather say so than guess.\n\nI can speak to: QueryPhi and its results, the control experiment that beat it, the anisotropy and topology work, the architecture and loss function, the continuity measurements, VISTA, his other projects, his skills and background, and how to get in touch.\n\nFor anything else, email is anirudhbharadwaj13@gmail.com.";
