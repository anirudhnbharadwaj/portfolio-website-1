/**
 * The parts of a person that a publication list cannot hold.
 *
 * Written to be true and non specific about gear and titles, so nothing here
 * goes stale. Fill in the bracketed details whenever you want.
 */

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/research', label: 'Research' },
  { href: '/projects', label: 'Projects' },
  { href: '/notes', label: 'Notes' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const originStory = {
  eyebrow: 'How I got here',
  title: 'I came looking for consciousness and stayed for the anatomy',
  paragraphs: [
    'I did my undergraduate degree in electronics and communication engineering, which is to say I was taught sampling theory, reconstruction, and the question of what you are allowed to conclude from an incomplete measurement. At the time I thought of that as the boring part of the syllabus.',
    'What I actually cared about was consciousness. I wanted to know how something built out of tissue produces an interior life, and MRI was the first instrument I found that let you look at the thing itself rather than argue about it. So I went toward brain imaging for reasons that were, honestly, more philosophical than scientific.',
    'The interest moved. Somewhere between learning how a spin echo works and learning what a Jacobian determinant means, I stopped being fascinated by the mind and started being fascinated by the body carrying it. What holds me now is a fact I find genuinely beautiful and cannot fully explain the pull of: a human body is the same in everyone and different in everyone, at the same time, and that is not a paradox but a measurable claim.',
    'Every person has a left putamen. No two are the same shape. Deformable registration is that sentence written as mathematics. You build a smooth, invertible map carrying one anatomy onto another, and what the map has to do in order to succeed is exactly the difference between those two people. Atlases, morphometry, longitudinal disease tracking and label transfer all rest on that single operation. It is quiet infrastructure, and I like that about it.',
    'The sampling theory turned out not to be the boring part. It turned out to be the whole foundation.',
  ],
};

export const phdMotivation = {
  eyebrow: 'Why a PhD',
  title: 'I want the time to be wrong slowly',
  paragraphs: [
    'Before graduate school I spent two years building medical device software, including a real time engine processing 100 Hz sensor streams and the ISO 13485 calibration and quality control tooling around it. That work taught me something no paper had: the distance between a method that works on curated data and a method somebody can use on a patient is enormous, and it is almost entirely invisible from inside a research group.',
    'I want to spend a decade closing parts of that distance. Not optimising benchmark numbers, and not shipping a demo. The specific thing I want to get good at is building models of anatomy that are continuous, physically constrained, and honest about their own uncertainty, then proving whether those three properties actually matter in a regime where they are not merely decorative.',
    'The reason is concrete. A clinician reading a longitudinal study deserves to know which part of the measured change is real and which part is the registration algorithm being confidently wrong. Right now we mostly cannot tell them. A deformation field that could report where it should not be trusted would change how these methods get used, because the failure nobody catches is the warp that is smooth, plausible and incorrect.',
  ],
  wantToLearn: [
    {
      title: 'Cardiovascular anatomy and haemodynamics',
      body: 'I do not know this yet and I am not going to pretend otherwise. Blood is a moving, pressurised, compliant system, and the anatomy deforms because of forces I currently cannot model. I want to learn it properly rather than treat the heart as another organ shaped segmentation target.',
    },
    {
      title: 'Physics informed modelling',
      body: 'My regularisers are already borrowed physics: kinetic energy, bending energy, a log barrier keeping the Jacobian positive. Replacing a generic smoothness prior with the actual governing equations of the tissue is the natural next step, and Navier-Stokes residual losses for pressure and wall shear stress are a change of equation rather than a change of method.',
    },
    {
      title: 'Sparse view and limited angle reconstruction',
      body: 'Recovering a 3D coronary tree from a handful of X-ray projections is the same inverse problem I already work on, wearing different clothes. My whole thesis is about when a continuous field recovers information a lattice cannot under sparse sampling. This is the regime where that question stops being academic.',
    },
    {
      title: 'Calibrated uncertainty',
      body: 'My correspondence loss is a heteroscedastic estimator with a learned precision, but it is only calibrated in the sense that it helps optimisation. Whether a model’s stated confidence means anything is a question I do not yet know how to answer, and it is the one I most want to.',
    },
  ],
};

export const astro = {
  eyebrow: 'Outside the lab',
  title: 'Long integrations, faint signal',
  lead: 'I photograph the night sky. It is the same problem as my day job wearing a different hat: pull a faint signal out of noise using long integrations, careful calibration, and a great deal of patience in post.',
  paragraphs: [
    'Astrophotography taught me things about my research that no course did. You cannot brute force a faint target. You stack many exposures because the signal adds coherently and the noise adds in quadrature, which is the same reason my registration metrics need 115 paired cases rather than a striking example. You calibrate with darks and flats because your instrument has a systematic character you must measure and remove, which is the same reason I built a matched control instead of trusting an aggregate number.',
    'And you learn to distrust a beautiful result. A Milky Way frame can be pushed until it looks spectacular and means nothing, in exactly the way a registration field can be smoothed until it looks plausible and has stopped describing the patient. Knowing where the line is, in both cases, is mostly a matter of having crossed it before.',
    'It is also just the thing I do when I need to not think about a loss curve. Driving somewhere genuinely dark, waiting for the core to clear the horizon, and being reminded that the interesting problems are not all inside a GPU.',
  ],
  note: 'A gallery of frames goes here. Drop images into public/images/astro and they will appear.',
};

export const gaming = {
  eyebrow: 'Also true',
  title: 'Gaming',
  body: [
    'I game. It is my off switch, and I am unapologetic about it.',
    'There is a defensible research argument to make here about spatial reasoning, systems thinking, and reading a complex state under time pressure, and some of it is even true. But mostly it is that after a day spent staring at Jacobian determinants, it is good to do something with an immediate feedback loop and no reviewers.',
  ],
};

export const currentlyDoing = [
  'Finishing the CHAOS anisotropy study, where the one hypothesis that survived my own falsification test gets tested properly, with a pre-specified endpoint and a dose response design.',
  'Reading cardiovascular anatomy and haemodynamics from the beginning, because my results keep pointing toward problems where sampling is sparse and the physics is not optional.',
  'Applying for PhD positions starting 2027.',
];

export const nowStatus = {
  label: 'Currently',
  value: 'Finishing an M.S. in Computer Vision, graduating December 2026',
  seeking: 'Applying for PhD positions starting 2027',
};
