/**
 * The parts of a person a publication list cannot hold.
 *
 * Written to stay true across every application, not tailored to one lab.
 */

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/projects', label: 'Projects' },
  { href: '/notes', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const originStory = {
  eyebrow: 'How I got here',
  title: 'I came looking for consciousness and stayed for the anatomy',
  paragraphs: [
    'My undergraduate degree was in electronics and communication engineering, which meant sampling theory, reconstruction, and the question of what you are allowed to conclude from an incomplete measurement. At the time I filed that under the dry part of the syllabus.',
    'What I actually cared about was consciousness. I wanted to know how something built out of tissue produces an interior life, and MRI was the first instrument I found that let you look at the thing itself instead of arguing about it. So I went toward brain imaging for reasons that were, honestly, more philosophical than technical.',
    'The interest moved. Somewhere between learning how a spin echo works and learning what a Jacobian determinant means, I stopped being fascinated by the mind and started being fascinated by the body carrying it. What holds me now is a fact I find genuinely beautiful and cannot fully account for the pull of: a human body is the same in everyone and different in everyone, at the same time, and that is not a paradox but a measurable claim.',
    'Every person has a left putamen. No two are the same shape. Deformable registration is that sentence written as mathematics. You build a smooth, invertible map carrying one anatomy onto another, and what the map has to do in order to succeed is exactly the difference between those two people. Atlases, morphometry, longitudinal disease tracking and label transfer all rest on that single operation. It is quiet infrastructure, and I like that about it.',
    'The sampling theory turned out not to be the dry part. It turned out to be the whole foundation.',
  ],
};

/**
 * The home page teaser. Deliberately not a slice of originStory, so the two
 * pages never print the same sentences.
 */
export const originTeaser = {
  eyebrow: 'How I got here',
  title: 'I came looking for consciousness and stayed for the anatomy',
  paragraphs: [
    'I went toward brain imaging for reasons that were more philosophical than technical, and the interest moved once I got there. What holds me now is the body rather than the mind it carries.',
    'A human body is the same in everyone and different in everyone at once, and that is a measurable claim rather than a paradox. Registration is that sentence written as mathematics, which is most of why I find it worth doing.',
  ],
};

export const phdMotivation = {
  eyebrow: 'Why a doctorate',
  title: 'I want the time to do this properly',
  paragraphs: [
    'Before graduate school I spent two years building medical device software, including a real time engine processing 100 Hz sensor streams and the ISO 13485 calibration and quality control tooling around it. That work taught me something no paper had. The distance between a method that works on curated data and a method somebody can use on a patient is enormous, and it is almost entirely invisible from inside a lab.',
    'I want to spend the next decade closing parts of that distance. The specific thing I want to get good at is building models of anatomy that are continuous, physically constrained, and honest about their own uncertainty, then establishing where those properties actually matter rather than where they merely sound impressive.',
    'The reason is concrete. Someone reading a longitudinal study deserves to know which part of a measured change is real and which part is the algorithm being confidently wrong. A deformation field that could report where it should not be trusted would change how these methods get used, because the case nobody catches is the warp that is smooth, plausible and quietly incorrect.',
    'I am not attached to one organ or one modality. The problems I find interesting are the ones where the measurement is incomplete and the physics is not optional, and those show up nearly everywhere in medical imaging.',
  ],
  wantToLearn: [
    {
      title: 'Physics constrained modelling',
      body: 'My regularisers are already borrowed physics: kinetic energy, bending energy, a log barrier holding the Jacobian positive. Replacing a generic smoothness prior with the governing equations of the tissue itself is the natural next step, and I would like to learn to do it properly rather than by analogy.',
    },
    {
      title: 'Calibrated uncertainty',
      body: 'My correspondence objective is already a heteroscedastic estimator with a learned precision, but it is calibrated only in the sense that it helps optimisation. Whether a model stated confidence means anything is a question I do not yet know how to answer, and it is the one I most want to.',
    },
    {
      title: 'Reconstruction from incomplete measurements',
      body: 'Sparse view, limited angle, undersampled k-space, anisotropic acquisition. These are the same inverse problem in different clothes, and my results keep pointing toward the regime where sampling is the binding constraint rather than model capacity.',
    },
    {
      title: 'Learning across modalities and scales',
      body: 'I have worked on MRI, CT, chest radiographs and histopathology, and each one taught me that the hard part is rarely the architecture. I want to understand what actually transfers between them and what only appears to.',
    },
  ],
};

export const astro = {
  eyebrow: 'Outside the lab',
  title: 'Long integrations, faint signal',
  lead: 'I photograph the night sky. It is the same problem as my day job wearing a different hat: pull a faint signal out of noise using long integrations, careful calibration, and a great deal of patience in post.',
  paragraphs: [
    'Astrophotography taught me things about my own field that no course did. A faint target rewards patience rather than force. You stack many exposures because signal adds coherently while noise adds in quadrature, which is the same reason a claim about registration accuracy needs a hundred paired cases rather than one striking example. You shoot calibration frames because your instrument has a systematic character you must measure and remove, which is the same reason a comparison needs a matched control rather than a published number.',
    'And you learn to be careful with a beautiful result. A Milky Way frame can be pushed until it looks spectacular and means nothing, in exactly the way a deformation field can be smoothed until it looks plausible and has stopped describing the patient. Knowing where that line sits, in both cases, is mostly a matter of having crossed it before.',
    'It is also simply what I do when I want to think about something other than a loss curve. Driving out to Kissimmee Prairie Preserve, which is the only International Dark Sky Park in Florida, waiting for the core to clear the horizon, and being reminded that the interesting problems are not all inside a GPU.',
  ],
};

export const gaming = {
  eyebrow: 'Also true',
  title: 'Gaming',
  body: [
    'I game. It is my off switch and I am unapologetic about it.',
    'There is a defensible argument to make here about spatial reasoning, systems thinking and reading a complex state under time pressure, and some of it is even true. But mostly it is that after a day spent staring at Jacobian determinants, it is good to do something with an immediate feedback loop and no reviewers.',
  ],
};

export const currentlyDoing = [
  'Running the anisotropy study on CHAOS, which asks where a continuous field earns its keep once voxel spacing stops being uniform.',
  'Teaching assistant for CAP 4453 Robot Vision at UCF, which has been an unexpectedly good way to find the gaps in my own foundations.',
  'Applying for doctoral positions starting 2027.',
];

export const nowStatus = {
  label: 'Currently',
  value: 'Finishing an M.S. in Computer Vision, graduating December 2026',
  seeking: 'Applying for PhD positions starting 2027',
};
