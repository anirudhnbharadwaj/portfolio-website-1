import { NoteType } from '@/lib/types/research';

/**
 * Long form pieces. Body strings support three prefixes:
 *   '## '   renders a subheading
 *   '> '    renders a pull quote
 *   '!fig ' renders a figure, written as src | caption | alt
 */

export const notes: NoteType[] = [
  {
    id: 'what-drives-registration',
    title: 'What actually drives accuracy in learned registration',
    hook:
      'Five networks, one objective, one protocol. The training setup decides the accuracy, and the network decides where the optimization starts.',
    date: 'December 2026',
    readingTime: '6 min',
    tags: ['INR-Flow', 'IPMI 2027', 'Experimental design'],
    body: [
      'A new registration network usually arrives with company: its own objective, its own way of turning a network output into a deformation, and its own training schedule. When the score goes up, all four have moved. The paper I submitted to IPMI 2027 holds three of them still.',
      '## The design',
      'Five backbones, from VoxelMorph at 0.27 million parameters to TransMorph at 46.8 million, each predict a stationary velocity field. Every field is integrated the same way. Every network trains with the same unsupervised objective, on the same 403 brains, for the same 100 epochs, and is scored by the same code. The one thing that varies is the network in the middle.',
      '!fig /images/figures/ipmi-study-design.webp | Five backbones, one deformation model, one fixed setup. | Study design diagram',
      '## The setup decides the accuracy',
      'Retrained with their own published objectives, seven of the eight established baselines span 0.077 Dice on IXI atlas registration, and the eighth, VoxelMorph-diff, sits at 0.590. Under the shared setup, five backbones whose sizes differ 170 fold span 0.008.',
      'The arrows in the next figure are the part I find most striking. VoxelMorph moves from 0.674 to 0.756, ViT-V-Net from 0.706 to 0.758 and TransMorph from 0.742 to 0.763, each with its architecture untouched. All five backbones finish ahead of the strongest published baseline, TransMorph-bspl at 0.751. INR-Flow, the 5.5-million-parameter model I designed, reaches 0.761 and wins on 105 of 115 cases.',
      '!fig /images/figures/ipmi-objective-vs-architecture.webp | Orange: published objectives. Blue: the shared objective. Arrows show the same network before and after. | Test Dice under published and shared objectives',
      '## The network decides where you start',
      'To see what a backbone contributes on its own, we take the output of each trained network and keep optimizing it for that specific pair of scans, under one fixed objective. If a network had learned something the objective could not reach by itself, the gap between networks would survive. Between 74 and 78 percent of it disappears, and what remains is at most 0.0015 Dice in every contrast.',
      'Proposition 2 in the paper makes the bookkeeping exact. Any difference between two models splits into an amortized part, which refinement removes, and an attainable part, which it keeps. The split holds case by case, as an identity.',
      '!fig /images/figures/ipmi-refinement.webp | Dice before and after refinement. The networks start apart and finish together. | Dice before and after refinement',
      '> A backbone acts mainly as an initialization. It decides how close you start, and the objective decides where you finish.',
      '## The ranking belongs to the setting',
      'On the IXI atlas task, the matched U-Net leads INR-Flow by 0.003 Dice. Move the models to OASIS with no retraining and the order reverses: INR-Flow leads by 0.014, on 188 of 197 independent pairs. On abdominal MR and CT, with each model tuned separately, the U-Net leads. Of 28 ablations, two change their verdict between the training cohort and the new one.',
      'That is worth knowing before choosing a model for a hospital whose scanner was not in the training set. An ablation table from one dataset describes that dataset.',
      '## A recipe for the next comparison',
      'Hold the setup fixed. Refine every model under one objective and credit the backbone with what remains. Then repeat the whole comparison on a cohort nobody trained on. It costs compute, and it turns a leaderboard into an explanation.',
    ],
  },
  {
    id: 'measured-or-imagined',
    title: 'Measured, or imagined?',
    hook:
      'A generative model can add detail to an MRI that looks right and belongs to nobody in the room. There is a way to measure which detail is which.',
    date: 'December 2026',
    readingTime: '6 min',
    tags: ['Generative models', 'Low-field MRI', 'Certification'],
    body: [
      'A portable MRI scanner at 64 mT can be wheeled to a bedside. Its images are coarser than those of a 3 T scanner, and generative models are remarkably good at closing the visual gap. The question that matters in a clinic is which of the added detail was measured in this patient, and which was supplied by everyone the model was trained on.',
      '## Other people as a control group',
      'The starting point is a comparison that [Khole and colleagues published in September 2026](https://arxiv.org/abs/2609.36837). Take the enhanced scan of one person and compare it with the 3 T scan of that same person. Then compare it with the 3 T scans of other people. Detail that belongs to the patient agrees with the patient more than with anyone else. Detail drawn from the population agrees with both equally. In this note, the difference between the two at each spatial scale is called identity.',
      'It needs no model of the scanner and no access to the network. It needs paired scans, and other people, and most imaging datasets already contain both.',
      '## What a real low-field scan contains',
      'Eleven volunteers in a public dataset from Leiden were scanned at 64 mT and at 3 T. In the real 64 mT images, patient identity reaches down to 3.3 mm, in line with the 3 to 4 mm that Khole and colleagues report. In a simulated version of the same acquisition it reaches 1.6 mm. A simulation is a generous stand-in for the real scanner, and both studies put a number on how generous.',
      '!fig /images/projects/certified-real-lowfield.webp | Identity by spatial scale. Red: real 64 mT. Blue: 3 T at the same resolution. Dashed: simulated. | Identity correlation for real and simulated low-field MRI',
      '## Certifying a resolution',
      'Once identity can be measured, it can be certified, and that is the part I add. A set of calibration subjects fixes the finest scale at which a model still carries the patient, with a controlled error rate. Everything finer is replaced by the conservative estimate, so the detail on screen is detail the measurement supports.',
      'On 209 brains from IXI, degraded to a known limit of 3.2 mm, the certificate stopped at 3.1 mm. Nobody told it the limit. Showing only certified detail raised a posterior sampler from 22.19 to 24.01 dB PSNR, and from 0.721 to 0.819 SSIM. The theory holds up too: at the cutoff it predicts identity correlations of 0.83 and 0.69, and the experiment gives 0.84 and 0.73.',
      '!fig /images/projects/certified-brain.webp | Top: one region of one brain, enhanced by different methods. Bottom: identity and detail by spatial scale. | Enhanced brain MRI with identity spectra',
      '## The same question in a beating heart',
      'Time behaves like space here. Across 150 cardiac cine studies, with 8 of 24 phases acquired, the first five harmonics of the heartbeat are certified as the motion of this patient.',
      '> Realism is a property of an image. Identity is a property of an image and a person.',
      '## Flow matching, and a new scanner',
      'The same certificate works for deep generative models. I trained a flow matching network with 10.8 million parameters on simulated low-field input from Philips scanners. It is certified to 2.2 mm, beyond the 3.2 mm limit of the acquisition. In a single generated image, 48 percent of the detail finer than that limit is unrelated to the patient. Averaging 8 samples lowers it to 23 percent and keeps the detail that belongs to the patient.',
      'Then the scanner changed. On an unseen GE scanner, recalibration on 31 subjects sets the limit at 2.6 mm, so each scanner gets its own certificate. The averaged output leads a same-size U-Net there in both PSNR, 26.75 against 26.49 dB, and LPIPS, 0.083 against 0.100. Across seven thresholds, false certificates stay at or below 3.6 percent, against a limit of 5 percent.',
      'A second model reconstructs 24 phases of the heartbeat from 8, with 7 percent lower motion error than interpolation on 30 test patients. The next step is to confirm the results on real paired low-field scans.',
    ],
  },
  {
    id: 'tokens-where-the-tumor-is',
    title: 'Spend the tokens where the tumor is',
    hook:
      'A vision transformer gives the background of a brain scan the same compute as the edge of a tumor. BALM changes the budget and keeps the accuracy.',
    date: 'December 2026',
    readingTime: '5 min',
    tags: ['BALM', 'DINOv3', 'Efficiency'],
    body: [
      'A vision transformer cuts a brain slice into 225 patches and spends the same compute on each of them. Most patches are background or healthy tissue whose answer was never in doubt. The errors sit somewhere else: in our baseline, 71 percent of whole tumor errors fall within 2 mm of the tumor surface.',
      '!fig /images/projects/balm-report-qualitative.webp | Three patients. The learned prior finds the tumor, and BALM keeps fine tokens there while the background merges. | Brain MRI slices with the learned tumor prior, BALM token groups and error maps',
      '## A strong baseline',
      'The simplest way to speed up a transformer is to feed it a smaller image. It takes one line of code and it is genuinely quick, so it sets the bar. A method has to win at the same measured latency, in milliseconds on a real GPU, and not at the same theoretical operation count.',
      '## How BALM spends a budget',
      'BALM keeps a fixed number of tokens and merges the rest with their neighbors. After the first transformer block, a linear probe with 769 parameters predicts which tokens touch tumor. Those merge last. Everything else collapses into compact local groups over three rounds of matching, and the decoder still receives the full grid. The backbone is a frozen DINOv3 ViT-B/16 and stays exactly as released.',
      '!fig /images/projects/balm-report-pipeline.webp | BALM inside a frozen DINOv3 encoder. Orange marks what BALM adds. | Diagram of the BALM pipeline inside a DINOv3 encoder',
      '## What it delivers',
      'With 100 of 225 tokens, BALM matches the full model on 187 validation patients, 0.8347 against 0.8346 macro Dice, at 1.45 times the speed. With 64 tokens it runs 1.63 times faster at 0.829. Against lower resolution at the same latency, it leads by 0.075 to 0.13 Dice from 24 ms upward.',
      '!fig /images/projects/balm-report-latency.webp | Dice against measured latency. Up and to the left is better. | Dice against latency for BALM and alternatives',
      'The boundary is where the difference is clearest. BALM keeps the error rate in boundary tokens at 10.8 percent, the same as the full model. Lower resolution takes it to between 18 and 21 percent. For enhancing lesions between 100 and 1,000 voxels, BALM detects 89 percent, the same as the full model.',
      '!fig /images/projects/balm-report-errors.webp | BALM keeps the boundary error, the error distribution and the lesion detection of the full model. | Bar charts of boundary token error, error distance and lesion detection',
      '> The first block of a frozen foundation model already knows roughly where the tumor is. 769 parameters are enough to ask it.',
      '## The part around the model',
      'Much of the work was measurement: 3D boundary and lesion metrics, paired tests with Holm correction, latency from CUDA events with interleaved repeats, checkpoint provenance, and 75 unit tests, one of which checks that BALM with every token kept reproduces the baseline bit for bit.',
      'BALM came out of a team project for CAP 6411 Computer Vision Systems, with Faramarz Aboutalebi, Jordan Becci and Michael Nepywoda. The code, the report and the full results are on GitHub.',
    ],
  },
  {
    id: 'graduated',
    title: 'Graduated',
    hook:
      'M.S. in Computer Vision, University of Central Florida, December 11, 2026. What two years produced, and what comes next.',
    date: 'December 2026',
    readingTime: '2 min',
    tags: ['Milestone'],
    body: [
      'On December 11, 2026, I graduated from the University of Central Florida with an M.S. in Computer Vision and a GPA of 3.875.',
      '## What the two years produced',
      '**INR-Flow, and a study of what makes registration work.** My thesis project became a first-author paper, now under review at IPMI 2027. It covers five backbones, three datasets and 28 ablations, with an exact way to say what a network contributes.',
      '**VISTA.** A benchmark of about 12,000 video and query pairs that shows where vision-language models understand an interaction and where they recognize the objects and guess, at the CVPR 2026 PVUW Workshop.',
      '**BALM.** Token merging for a frozen DINOv3 encoder that keeps its accuracy on brain tumor MRI at 1.45 times the speed.',
      'Around them sat ten courses, from Medical Image Computing to the mathematics of deep learning, and a semester as teaching assistant for Robot Vision.',
      '## Thank you',
      'To my mother, who has supported me all along and gave me the opportunity to pursue this degree.',
      'To Dr. Pegah Khosravi and Dr. Amrit Singh Bedi, who supervised the thesis, and to Dr. Karthik Gopinath for all his support and mentorship. To Dr. Dharmesh R Tailor and Dr. Yogesh Singh Rawat for their guidance and insights. To Dr. Niels Da Vitoria Lobo, my academic advisor, whose Robot Vision course I had the pleasure of assisting.',
      'And to my co-authors, my teammates, and everyone else who was part of these two years.',
      '## Next',
      'My next step is to confirm certified MRI enhancement on real paired low-field scans, and I am open to PhD positions and research roles in medical imaging in 2027. If that overlaps with what you do, I would be glad to hear from you.',
    ],
  },
  {
    id: 'threads-of-the-infinite',
    title: 'Threads of the infinite',
    hook:
      'An essay I wrote away from the lab, about the questions that do not resolve. Hosted on Medium.',
    date: 'May 2025',
    readingTime: '10 min',
    tags: ['Essay', 'Elsewhere'],
    externalUrl:
      'https://medium.com/@anirudhbharadwaj13/threads-of-the-infinite-a-seekers-web-from-avidya-to-vidya-48d2843cf247',
    externalLabel: 'Read on Medium',
    body: [
      'This one is not about imaging and does not belong to my research. I wrote it over a long stretch of late nights, trying to hold two ways of explaining the world next to each other without forcing either to give way, and to mark clearly where my own reasoning ends.',
      'It is an experiment rather than a finished argument, and I have left it that way on purpose. It is the closest record I have of how I think when nothing is being graded, and the habit it comes from is the same one that makes me want to know which part of a result is doing the work.',
    ],
  },
  {
    id: 'grid-to-function',
    title: 'From a grid of numbers to a function',
    hook:
      'Why INR-Flow stores a deformation as a function rather than on a voxel lattice, and what that makes possible.',
    date: 'August 2026',
    readingTime: '7 min',
    tags: ['INR-Flow', 'Implicit neural representations', 'Method'],
    body: [
      'Almost every deep registration method predicts a displacement vector at each node of a fixed voxel grid. It is such a default that papers rarely justify it. You have a volume, you have a convolutional network, the network emits three channels, and those three channels are your deformation. Done.',
      'The trouble is that a deformation is not naturally a grid. It is a map from space to space. Discretizing it onto the same lattice as the image is a convenience inherited from the data format, and that convenience has costs that only become visible when you go looking.',
      '## Three things the lattice takes from you',
      'The field only exists at grid nodes. Ask what the deformation is halfway between two voxels and you are interpolating a quantity you never actually modeled. That is fine when you only ever evaluate on the same grid, and it stops being fine the moment you want a different resolution.',
      'The spatial derivatives are piecewise constant. This one matters more than it sounds, because the Jacobian determinant of the warp is exactly how the field judges whether a deformation is physically plausible. If that determinant goes negative, tissue has passed through itself. Computing it by finite differences on a lattice gives you a staircase approximation of the thing you care most about.',
      'And the discretization can itself produce folds. Not because the underlying transformation was invalid, but because the representation could not express a valid one at that resolution.',
      '## What a function gives you instead',
      'INR-Flow predicts the velocity field as a continuous function of coordinates. A modulated SIREN takes a query point and returns the velocity there. Not a lookup, an evaluation. Scaling and squaring integrates that velocity into a diffeomorphism through its exponential map.',
      'Three things follow immediately. You can evaluate the deformation anywhere, at any resolution, after training is finished. The Jacobian is available analytically through automatic differentiation, at any coordinate, rather than as a finite difference on a grid. And the topology constraint can be applied to the continuous field rather than to its discretization.',
      '> The model has 5.5 million parameters. The strongest baseline it beats has 46.8 million. In medical imaging that ratio matters: a model eight times smaller fits alongside a clinical pipeline.',
      '## The part that took longest',
      'Getting a SIREN to behave inside a registration model took care. The decoder is zero initialized so training starts exactly at the identity warp, because a registration model that begins by scrambling the image never recovers. The velocity heads are bounded, because unbounded ones diverge and take Dice from 0.41 to 0.02. The conditioning vector is sampled at the corresponded location rather than the query location, which sounds like a detail and is the difference between the decoder seeing relevant evidence and seeing noise.',
      'What came out reaches 0.761 mean Dice on IXI atlas registration, ahead of the strongest of eight retrained baselines on 105 of 115 cases, and keeps folding below 0.001 percent of voxels. Moved to a different cohort with no retraining, it leads a matched U-Net on 188 of 197 pairs.',
      '*Updated in December 2026 with the results submitted to IPMI 2027.*',
    ],
  },
  {
    id: 'measuring-continuity',
    title: 'Everybody claims continuity. Almost nobody measures it.',
    hook:
      'Implicit representation papers all assert their field is continuous. I built the instruments to check, and the answer was more interesting than a yes.',
    date: 'August 2026',
    readingTime: '6 min',
    tags: ['Measurement', 'Implicit neural representations', 'Method'],
    body: [
      'Read enough papers on implicit neural representations for registration and you notice a pattern. Every one of them states that the field is continuous, that it can be queried at arbitrary resolution, that this is the central advantage. And not one of them measures it.',
      'The reason is easy to see. Continuity feels like a property you get by construction: you wrote a function, functions are continuous, what is there to check? But "the field is a continuous function" and "the field carries information a grid cannot" are completely different claims, and only the first one follows from the architecture.',
      '## Building the instruments',
      'So I built measurements. Field continuity divergence asks how far the native field is from a trilinear resampling of itself, which is exactly the thing a lattice could have represented. Super Nyquist spectral energy asks how much of the field power sits above the voxel Nyquist frequency, which is the content a grid provably cannot carry. And a Jacobian convergence certificate compares the finite difference Jacobian against the automatic differentiation one as the step size shrinks: if the field is genuinely differentiable, those two must converge.',
      'The convergence certificate came out clean. Relative error falls from 0.26 to 0.023 as the step shrinks by two orders of magnitude, which is what a differentiable field is supposed to do and what a staircase would not.',
      '## The result that reframed the project',
      'The divergence measurement was more interesting. On 1 mm isotropic brain MRI the continuous field is measurably distinct from a lattice, where every grid baseline scores exactly zero by construction. But the size of that difference is small, and its effect on anatomical accuracy is smaller still.',
      'The spectral measurement explained why. Almost all of the trained velocity field power sits below the voxel Nyquist frequency. The field is smooth. It is not secretly carrying high frequency structure that a grid was missing, because at 1 mm isotropic there is very little such structure left in the data to carry.',
      '> The measurement describes the sampling regime as much as the representation, and it told me exactly where to look next.',
      '## Why this was worth doing',
      'The measured version of the claim is sharper and far more useful than the general one. On isotropic brain MRI sampling is generous, so a continuous field and a lattice converge in what they can express. That matches what the controlled study later found: matched backbones land within 0.005 Dice of each other in-domain, and separate when the cohort changes.',
      'Having an instrument rather than an assertion is what makes it possible to say that precisely.',
    ],
  },
  {
    id: 'anisotropy-answer',
    title: 'Turning anisotropy into a dial',
    hook:
      'One abdominal benchmark holds thick slice MR and thin slice CT. That makes slice spacing a variable you can control, and it pointed at one component of the network.',
    date: 'August 2026',
    readingTime: '4 min',
    tags: ['CHAOS', 'Experimental design', 'Anisotropy'],
    body: [
      'Brain MRI for research is generously sampled at 1 mm in every direction. Most clinical MRI is not. A typical abdominal volume might be 1.5 mm in plane and 7 mm between slices, close to five to one, and a registration method has to carry a smooth deformation across that gap.',
      '## Why CHAOS',
      'The CHAOS benchmark holds abdominal MR at roughly five to one and abdominal CT with much finer spacing, inside one dataset with one protocol. Decimating the slices further, by a factor of two for MR and six for CT, turns anisotropy from a difference between datasets into a dial inside one of them.',
      'Each backbone is tuned separately, trained in five-fold cross-validation split by subject, and compared on the same pairs. Accuracy and folding are both recorded, because a method can buy overlap by letting the warp tear.',
      '## What the dial showed',
      'The matched U-Net leads the coordinate network in all three settings, with 0.570 against 0.505 Dice on MR, 0.556 against 0.500 on decimated MR, and 0.595 against 0.554 on decimated CT. On MR, the coordinate network folds less: 0.0045 percent of voxels against 0.030.',
      'Then came the useful experiment. Replacing the sinusoidal decoder with a plain ReLU decoder, and changing nothing else about the coordinate network, recovers 0.058 Dice on 56 of 60 pairs. The difference belongs to one component, the sine activation, and not to coordinate networks as a class.',
      '> A comparison tells you which model wins. Swapping one component tells you why.',
      '## What it is good for',
      'It gives a design rule: choose the decoder for the sampling of the data. It also became part of the argument in the IPMI submission, where the ranking of backbones turns out to depend on the setting, and the study maps where each one leads.',
      '*Updated in December 2026 with the completed CHAOS experiments.*',
    ],
  },
  {
    id: 'benchmark-as-instrument',
    title: 'A benchmark is an instrument, not a scoreboard',
    hook:
      'Working on VISTA changed how I report results in a completely different field.',
    date: 'July 2026',
    readingTime: '4 min',
    tags: ['VISTA', 'Evaluation', 'Practice'],
    body: [
      'VISTA asks whether vision-language models actually understand interactions in video or whether they recognize objects and guess the rest. Building it taught me something that transferred straight into medical imaging, which was not what I expected from a video benchmark.',
      '## Where evaluation harnesses actually break',
      'The hard part was never running the models. It was normalizing their output. Eleven systems, each producing free-form generative text, each with its own conventions about phrasing, hedging and format. Turning that into something comparable is most of the actual engineering, and it is the part that determines whether every downstream number means anything.',
      'Get it right and every number downstream means something. Get it approximately right and you get a leaderboard that looks fine while quietly measuring your string matching rather than their understanding.',
      '## What the taxonomy revealed',
      'VISTA decomposes videos into entities, their actions, and the relations between them, which makes it possible to break performance down along complementary axes instead of collapsing everything into one accuracy figure.',
      'Doing that surfaced pronounced spatio-temporal biases that the aggregate had averaged away. Models sitting within a point of each other overall behaved very differently once the axes were separated. One would handle spatial relations and lose the thread on temporal ordering; another the reverse. On a single number they looked like near equals.',
      '> Aggregate metrics are a compression, and compression discards exactly the information you need for diagnosis.',
      '## The habit it gave me',
      'When I moved to registration, the standard way to report a result is mean Dice over 30 anatomical structures. That is the same compression. A respectable mean says little about the small subcortical structures, and those happen to be the ones that matter for most neuroimaging questions.',
      'So my registration work compares methods case by case with exact paired tests, repeats every ablation on a second cohort, and reads each effect against a measured reference spread. I have seen how much a single mean averages away.',
    ],
  },
  {
    id: 'controls',
    title: 'Build the control that could change your mind',
    hook:
      'The most useful experiment I ran was the one designed to test what my own contribution was doing. It grew into the paper.',
    date: 'August 2026',
    readingTime: '4 min',
    tags: ['Experimental design', 'Practice', 'Attribution'],
    body: [
      'INR-Flow had a clean story and strong numbers: ahead of every retrained baseline, almost no folding, a fraction of the parameters. The natural explanation was the continuous representation.',
      'Then came a good question. How do you know it is the representation, and not the training objective?',
      '## A baseline cannot answer that',
      'Every baseline differs from your model in a dozen ways at once. Beating one tells you the whole system is good. It does not tell you which part of it is doing the work.',
      'What answers the question is a control that shares everything except the single thing being tested. So I built one: a U-Net with the same input and the same output, trained with my objective, my integrator, my data splits and my schedule. The only difference was the backbone.',
      '> If you cannot describe the control that would isolate your contribution, you do not yet know what your contribution is.',
      '## What it showed',
      'On brains from the training cohort, the two models finish within 0.005 Dice of each other, with the U-Net slightly ahead. On brains from a cohort neither had seen, INR-Flow leads by 0.014. The large gap to the published baselines came from the training setup, and the representation was doing something more specific and more interesting: it changed how the model transfers.',
      'One control became four. TransMorph, VoxelMorph and ViT-V-Net went through the same setup, then every model was refined case by case, and the experiment that started as a check turned into the main result of the paper.',
      '## What I do now',
      'I design the attribution experiment at the same time as the method. I also remove my own components one at a time, on two cohorts rather than one, because a component that adds nothing still costs compute and complexity.',
      '*Updated in December 2026 with the results submitted to IPMI 2027.*',
    ],
  },
  {
    id: 'stacking',
    title: 'What astrophotography taught me about experiments',
    hook: 'Signal adds coherently. Noise adds in quadrature. Everything else follows.',
    date: 'July 2026',
    readingTime: '3 min',
    tags: ['Astrophotography', 'Practice'],
    body: [
      'I photograph the night sky, and it has taught me more about experimental practice than most of the courses I have taken.',
      '## Why you stack',
      'You cannot brute force a faint target with one long exposure. You take many and stack them, because signal adds coherently across frames while noise adds in quadrature. The improvement goes as the square root of the number of frames.',
      'That is the same reason a claim about registration accuracy needs a hundred paired cases rather than one striking example. A single beautiful result is a single sample from a distribution you have not characterized.',
      '## Why you shoot calibration frames',
      'Darks capture your sensor thermal signature. Flats capture the vignetting and dust in your optical path. You subtract them because your instrument has a systematic character that has nothing to do with the sky, and if you do not measure it you will publish it as astronomy.',
      'That is the same reason a comparison needs a matched control rather than a number copied from someone else paper. Their number carries their instrument.',
      '## Why you learn to distrust a beautiful frame',
      'A Milky Way image can be pushed in post until it looks spectacular and means nothing. The structure you are admiring is stretched noise. It is genuinely difficult to tell by eye, and the only defense is knowing what your processing actually did.',
      '> A deformation field can be smoothed until it looks plausible and has stopped describing the patient. Same trap, different domain.',
      'Knowing where that line sits, in both cases, is mostly a matter of having crossed it before and been caught.',
    ],
  },
];

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

/** 'August 2026' becomes 202607, so newest first is a numeric sort. */
export function noteOrder(note: NoteType): number {
  const [month, year] = note.date.toLowerCase().split(/\s+/);
  const m = MONTHS.indexOf(month);
  return Number(year) * 100 + (m < 0 ? 0 : m);
}

/**
 * Newest first.
 *
 * Reading order should not depend on where an entry happens to sit in the
 * array: the essay from May 2025 was declared first and so was appearing above
 * pieces written over a year later.
 */
export const notesByDate: NoteType[] = [...notes].sort((a, b) => noteOrder(b) - noteOrder(a));
