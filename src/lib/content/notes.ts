import { NoteType } from '@/lib/types/research';

/**
 * Long form pieces. Body strings support two prefixes:
 *   '## ' renders a subheading
 *   '> '  renders a pull quote
 */

export const notes: NoteType[] = [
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
      'This one is not about imaging and does not belong to my research. I wrote it over a long stretch of late nights, trying to hold two ways of explaining the world next to each other without forcing either to give way, and to be honest about where my own reasoning ran out.',
      'It is an experiment rather than a finished argument, and parts of it are almost certainly wrong. I have left it that way on purpose. It is the closest record I have of how I think when nothing is being graded, and the habit it comes from is the same one that makes me want to know which part of a result is doing the work.',
    ],
  },
  {
    id: 'grid-to-function',
    title: 'From a grid of numbers to a function',
    hook:
      'Why I stopped storing deformations on a voxel lattice, and what became possible once I did.',
    date: 'August 2026',
    readingTime: '7 min',
    tags: ['QueryPhi', 'Implicit neural representations', 'Method'],
    body: [
      'Almost every deep registration method predicts a displacement vector at each node of a fixed voxel grid. It is such a default that papers rarely justify it. You have a volume, you have a convolutional network, the network emits three channels, and those three channels are your deformation. Done.',
      'The trouble is that a deformation is not naturally a grid. It is a map from space to space. Discretising it onto the same lattice as the image is a convenience inherited from the data format, and that convenience has costs that only become visible when you go looking.',
      '## Three things the lattice takes from you',
      'The field only exists at grid nodes. Ask what the deformation is halfway between two voxels and you are interpolating a quantity you never actually modelled. That is fine when you only ever evaluate on the same grid, and it stops being fine the moment you want a different resolution.',
      'The spatial derivatives are piecewise constant. This one matters more than it sounds, because the Jacobian determinant of the warp is exactly how the field judges whether a deformation is physically plausible. If that determinant goes negative, tissue has passed through itself. Computing it by finite differences on a lattice gives you a staircase approximation of the thing you care most about.',
      'And the discretisation can itself produce folds. Not because the underlying transformation was invalid, but because the representation could not express a valid one at that resolution.',
      '## What a function gives you instead',
      'QueryPhi predicts the velocity field as a continuous function of coordinates. A modulated SIREN takes a query point and returns the velocity there. Not a lookup, an evaluation. Scaling and squaring integrates that velocity into a diffeomorphism through its exponential map.',
      'Three things follow immediately. You can evaluate the deformation anywhere, at any resolution, after training is finished. The Jacobian is available analytically through automatic differentiation, at any coordinate, rather than as a finite difference on a grid. And the topology constraint can be applied to the continuous field rather than to its discretisation.',
      '> The model is 5.5 million parameters. The transformer baselines it beats are 46.8 million. That ratio is not a vanity metric in medical imaging: a model eight times smaller is one that fits alongside a clinical pipeline instead of replacing it.',
      '## The part that took longest',
      'Getting a SIREN to behave inside a registration model was not straightforward. The decoder is zero initialised so training starts exactly at the identity warp, because a registration model that begins by scrambling the image never recovers. The velocity heads are bounded, because unbounded ones diverge and take Dice from 0.41 to 0.02. The conditioning vector is sampled at the corresponded location rather than the query location, which sounds like a detail and is the difference between the decoder seeing relevant evidence and seeing noise.',
      'What came out reaches the highest mean Dice of all ten evaluated methods on IXI atlas registration at 0.7726, keeps folding to roughly one voxel in a million, and transfers to an entirely different cohort with no retraining while posting the best boundary accuracy in that comparison.',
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
      'It is not that anybody is being dishonest. Continuity feels like a property you get by construction: you wrote a function, functions are continuous, what is there to check? But "the field is a continuous function" and "the field carries information a grid cannot" are completely different claims, and only the first one follows from the architecture.',
      '## Building the instruments',
      'So I built measurements. Field continuity divergence asks how far the native field is from a trilinear resampling of itself, which is exactly the thing a lattice could have represented. Super Nyquist spectral energy asks how much of the field power sits above the voxel Nyquist frequency, which is the content a grid provably cannot carry. And a Jacobian convergence certificate compares the finite difference Jacobian against the automatic differentiation one as the step size shrinks: if the field is genuinely differentiable, those two must converge.',
      'The convergence certificate came out clean. Relative error falls from 0.26 to 0.023 as the step shrinks by two orders of magnitude, which is what a differentiable field is supposed to do and what a staircase would not.',
      '## The result that reframed the project',
      'The divergence measurement was more interesting. On 1 mm isotropic brain MRI the continuous field is measurably distinct from a lattice, where every grid baseline scores exactly zero by construction. But the size of that difference is small, and its effect on anatomical accuracy is smaller still.',
      'The spectral measurement explained why. Almost all of the trained velocity field power sits below the voxel Nyquist frequency. The field is smooth. It is not secretly carrying high frequency structure that a grid was missing, because at 1 mm isotropic there is very little such structure left in the data to carry.',
      '> That is not a failure of the representation. It is a statement about the sampling regime, and it told me exactly where to look next.',
      '## Why this was worth doing',
      'The honest version of the claim is narrower and much more useful than the one I started with. A continuous field is not automatically better than a lattice. It is better where sampling is the binding constraint. On isotropic brain MRI sampling is generous, so the two representations converge in what they can express, and the advantage shows up in topology and parameter efficiency rather than in raw overlap.',
      'Having an instrument rather than an assertion is what let me say that precisely instead of hand waving. It also meant that when I found the regime where continuity does pay, I could show the mechanism rather than just the outcome.',
    ],
  },
  {
    id: 'anisotropy-answer',
    title: 'The answer was anisotropy',
    hook:
      'If a continuous field only helps where sampling is the constraint, then the effect should scale with how badly sampled the data is. It does.',
    date: 'August 2026',
    readingTime: '6 min',
    tags: ['CHAOS', 'Experimental design', 'Anisotropy'],
    body: [
      'The measurements on brain MRI pointed somewhere specific. If a continuous field earns its keep where sampling is the binding constraint, then the place to look is data where sampling is genuinely poor along some axis. That is not exotic. It is most of clinical MRI outside neuroimaging.',
      'A typical abdominal MR volume might be 1.5 mm in plane and 7 mm between slices. That is close to five to one anisotropy. A voxel lattice trying to represent a smooth invertible deformation across slices that far apart is being asked to do something genuinely hard.',
      '## Turning anisotropy into a dial',
      'The CHAOS abdominal benchmark is unusually well suited to this, because it contains MR at roughly five to one and CT at roughly 1.3 to 1, cleanly separated with no overlap, inside one dataset with one label protocol. That turns anisotropy from a confound between datasets into a dial inside a single benchmark.',
      'The primary endpoint is pre-specified, and deliberately it is not accuracy. It is the fold free rate: the proportion of tuned configurations producing a deformation with essentially no negative Jacobian determinants. Accuracy is secondary and only comparable at matched folding, because any model can buy overlap by letting the warp tear.',
      '## What the early runs suggest',
      'Early search level runs on the anisotropic arm point the way the mechanism predicts, and the near isotropic arm looks flat, which is the pattern a dose response would produce.',
      'They are run at reduced fidelity, so they are enough to justify the full study and not enough to be it. The paper says so, and lists input resolution under scope rather than results.',
      '> A flat arm where the mechanism predicts flat is doing as much work as a moving one where it predicts movement. That pairing is what turns an observation into a dose response, and it is why the design matters more than any single number.',
      '## Why the design matters more than the number',
      'A single contrast, continuous beats lattice on one dataset, invites an obvious objection: something else about those two datasets could explain it. A dose response along an axis inside one dataset does not have that problem in the same way. The statistical model carries an explicit anisotropy by representation interaction term, so any confound that stays constant across the dial can shift the intercept but cannot manufacture the interaction.',
      'The per axis decomposition is the encouraging part. Essentially all of the continuous field measured deviation from a lattice concentrates on the coarsely sampled axis rather than the two fine ones, which is exactly where the hypothesis says it should appear.',
      '## What has to happen next',
      'One confound is named and queued. The continuous model carries a displacement clamp and the lattice control does not, and a clamp bears on folding directly, so an unclamped arm runs before any claim is made. On isotropic brain data the unclamped lattice already folds less rather than more, which is suggestive, and suggestive is not the same as settled.',
      'Naming that in the paper before a reviewer does costs one paragraph and buys a great deal of credibility.',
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
      'VISTA asks whether vision language models actually understand interactions in video or whether they recognise objects and guess the rest. Building it taught me something that transferred straight into medical imaging, which was not what I expected from a video benchmark.',
      '## Where evaluation harnesses actually break',
      'The hard part was never running the models. It was normalising their output. Eleven systems, each producing free form generative text, each with its own conventions about phrasing, hedging and format. Turning that into something comparable is most of the actual engineering, and it is the part that determines whether every downstream number means anything.',
      'Get it right and every number downstream means something. Get it approximately right and you get a leaderboard that looks fine while quietly measuring your string matching rather than their understanding.',
      '## What the taxonomy revealed',
      'VISTA decomposes videos into entities, their actions, and the relations between them, which makes it possible to break performance down along complementary axes instead of collapsing everything into one accuracy figure.',
      'Doing that surfaced pronounced spatio-temporal biases that the aggregate had averaged away. Models sitting within a point of each other overall behaved very differently once the axes were separated. One would handle spatial relations and lose the thread on temporal ordering; another the reverse. On a single number they looked like near equals.',
      '> Aggregate metrics are a compression, and compression discards exactly the information you need for diagnosis.',
      '## The habit it gave me',
      'When I moved to registration, the standard way to report a result is mean Dice over 30 anatomical structures. That is the same compression. A model can post a respectable mean while the small subcortical structures go unrecovered, and those happen to be the ones that matter for most neuroimaging questions.',
      'So my work reports per structure breakdowns, per case distributions, violin plots rather than bars, and critical difference diagrams rather than a ranked table. Not because reviewers ask for it, but because I have seen how much the mean averages away.',
    ],
  },
  {
    id: 'controls',
    title: 'Build the control that could change your mind',
    hook:
      'The most useful experiment I ran was the one designed to test whether my own contribution was doing anything.',
    date: 'August 2026',
    readingTime: '5 min',
    tags: ['Experimental design', 'Practice', 'Attribution'],
    body: [
      'The model had a clean story and good numbers: top of the benchmark, near fold free, a fraction of the parameters of the transformer baselines. Everything supported the claim that the continuous representation was the reason.',
      'Then someone asked the question I should have asked myself much earlier. How do you know it is the representation, and not your training objective?',
      '## The only honest way to answer',
      'A baseline comparison cannot answer that question. Every baseline differs from your model in a dozen ways at once, so beating one tells you your whole system is good, not which part of it is doing the work.',
      'What answers it is a control that shares everything except the single thing you are claiming credit for. So I built one: an ordinary voxel lattice model, trained with my loss, my integrator, my data splits, my schedule, my seeds and my own tuned hyperparameters. The only difference was the representation.',
      '> If the contribution is real, a control like this is the strongest evidence you can produce. If it is narrower than you thought, you would much rather learn that yourself than read it in a review.',
      '## What it told me',
      'On isotropic 1 mm brain MRI, the two are extremely close. Much closer than the baseline comparison had suggested. Which meant the large gap to the published baselines was substantially explained by the training objective, and the representation was contributing something smaller and more specific than the headline implied.',
      'It took about a day to sit with and then became the most useful thing I had. The claim was not mistaken, it was imprecise. It sent me looking for the regime where the representation should matter on mechanistic grounds, which is anisotropic sampling, and that is the study now underway.',
      '## What I do differently now',
      'I design the attribution experiment at the same time as the method, not after. If I cannot describe the control that would isolate my contribution, I do not yet understand what my contribution is.',
      'I also run removal studies on my own components rather than only on the baselines. A component that does nothing is not neutral. It is cost, complexity, and one more thing a reader has to take on trust.',
      '## The baseline I did not run, and why',
      'The comparison covers ten methods. A reader who knows this area will notice that NePhi is not among them, and the reason is worth stating rather than leaving as an omission for someone to find.',
      'NePhi is a neural deformation field with a deliberately similar motivation to mine, an approximately diffeomorphic transformation carried by a functional representation with latent codes rather than by a voxel grid, so it is the single most informative comparison available and I would rather have it than not. The obstacle is practical. The paper reports results on lung CT and brain MRI, but the repository itself lists uploading model weights and committing evaluation scripts as outstanding tasks, and the training configuration it ships is for lung. Putting it in my table honestly would mean training it from scratch on IXI and then tuning it with the same budget and the same protocol every other method here received, because a baseline given less care than the proposed method is not evidence of anything.',
      'That is a real piece of work rather than an afternoon, and doing it badly would be worse than not doing it. So it sits in the queue as a stated gap with a plan attached, not as a silence. Until it is run, the fair reading of my comparison is that it covers the published lattice based methods with public brain weights, which is a narrower claim than beating everything in the literature.',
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
      'That is the same reason a claim about registration accuracy needs a hundred paired cases rather than one striking example. A single beautiful result is a single sample from a distribution you have not characterised.',
      '## Why you shoot calibration frames',
      'Darks capture your sensor thermal signature. Flats capture the vignetting and dust in your optical path. You subtract them because your instrument has a systematic character that has nothing to do with the sky, and if you do not measure it you will publish it as astronomy.',
      'That is the same reason a comparison needs a matched control rather than a number copied from someone else paper. Their number carries their instrument.',
      '## Why you learn to distrust a beautiful frame',
      'A Milky Way image can be pushed in post until it looks spectacular and means nothing. The structure you are admiring is stretched noise. It is genuinely difficult to tell by eye, and the only defence is knowing what your processing actually did.',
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
