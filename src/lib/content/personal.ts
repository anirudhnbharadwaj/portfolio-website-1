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
  title: 'I came for the mind and stayed for the body carrying it',
  paragraphs: [
    'My undergraduate degree was in electronics and communication engineering, which meant sampling theory, reconstruction, and the question of what you are allowed to conclude from an incomplete measurement. At the time I filed that under the dry part of the syllabus.',
    'What I actually cared about was consciousness. I wanted to know how something built out of tissue produces an interior life, and MRI was the first instrument I found that let me look at the thing itself rather than argue about it. So I went toward brain imaging for reasons that were, honestly, more philosophical than technical.',
    'The interest moved. Somewhere between learning how a spin echo works and learning what a Jacobian determinant means, I stopped being fascinated by the mind and started being fascinated by the body carrying it, and by the machinery underneath both. Not only what a method scores, but why it works at all, and what it is quietly assuming while it does.',
    'That is the habit I have not been able to put down. When something works I want to know which part of it is doing the work. When it fails I want to know whether the model was wrong or the measurement was never going to carry the answer. Most of what I have built since is an attempt to make that question answerable instead of arguable.',
    'The field I landed in is medical image computing, and I care about the whole of it rather than one corner. Anatomy and what makes it vary between people. Segmentation, registration, reconstruction, and the geometry and optimisation sitting under all three. How an acquisition decides what a method can possibly recover. What a metric is actually measuring when it agrees with you.',
    'Registration is where that curiosity currently lives, because it states the thing plainly. Every person has a left putamen; no two are the same shape. A smooth invertible map carrying one anatomy onto another has to do exactly the work of that difference, and **what the map does is the difference**. Atlases, morphometry, longitudinal tracking and label transfer all rest on that one operation. It is quiet infrastructure, and I like that about it.',
    'The sampling theory turned out not to be the dry part. It turned out to be the foundation.',
  ],
};

/**
 * The home page teaser. Deliberately not a slice of originStory, so the two
 * pages never print the same sentences.
 */
export const originTeaser = {
  eyebrow: 'How I got here',
  title: 'I came for the mind and stayed for the body carrying it',
  paragraphs: [
    'I went toward brain imaging for reasons that were more philosophical than technical, and the interest moved once I arrived. What holds me now is anatomy, and the geometry and optimisation sitting underneath the methods that measure it.',
    'The habit I cannot put down is wanting to know which part of a result is doing the work. Most of what I have built since is an attempt to make that question answerable rather than arguable.',
  ],
};

export const phdMotivation = {
  eyebrow: 'Why a doctorate',
  title: 'I want the time to do this properly',
  paragraphs: [
    'A doctorate is not the only way to work on hard problems, and I thought about that for a while before deciding. What settled it is that the questions I have ended up caring about are *the slow kind*. They need a control built before the result is believed, an instrument built before the property is claimed, and the freedom to spend a month establishing that something is true rather than shipping the version that looks true. That is what a PhD is for, and I have not found another arrangement that protects it.',
    'Before graduate school I spent two years building medical device software, including a real time engine processing 100 Hz sensor streams and the ISO 13485 calibration and quality control tooling around it. That work taught me something no paper had. The distance between a method that works on curated data and a method somebody can use on a patient is enormous, and it is almost entirely invisible from inside a lab. I would like to spend a decade closing parts of that distance rather than admiring it.',
    'The specific thing I want to get good at is building models of anatomy that are continuous, physically constrained, and honest about their own uncertainty, then establishing where those properties actually matter rather than **where they merely sound impressive**. My own work has already made that distinction concrete for me: I built the control that showed my headline claim was broader than the evidence, and the narrower claim that survived is worth more than the one I set out to prove.',
    'The reason is concrete rather than aesthetic. Someone reading a longitudinal study deserves to know which part of a measured change is real and which part is the algorithm being confidently wrong. A deformation field that could report where it should not be trusted would change how these methods get used, because the case nobody catches is never the obvious failure. It is the warp that is smooth, plausible and quietly incorrect.',
    'I am not attached to one organ or one modality, and I would rather not become so this early. The problems I find interesting are the ones where the measurement is incomplete and the physics is not optional: sparse views, limited angles, undersampled acquisition, anisotropic sampling. Those are the same inverse problem wearing different clothes, and they show up nearly everywhere in medical imaging. Learning to recognise that shape across domains seems more useful to me than learning one domain very well and nothing else.',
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
    'It is also simply what I do when I want to think about something other than a loss curve. Driving out to Kissimmee Prairie Preserve, the only International Dark Sky Park in Florida, waiting for the core to clear the horizon, and being reminded that the interesting problems are not all inside a GPU.',
    'The sky is where the patience goes, but it is not the only thing I shoot. A fair amount gets taken on whatever is in my pocket, usually on nights and roads that were not planned. More of that will end up here.',
  ],
};

export const gaming = {
  eyebrow: 'Also true',
  title: 'Where I go when I am not working',
  body: [
    'Games are the one place I get genuinely unsupervised. Not a break from thinking so much as a different room to think in, with no reviewers and no one to convince.',
    'What I keep going back to is anything that trusts me to be somewhere and work it out. Sekiro, which is only ever about paying attention. Ghost of Tsushima, for what it does with quiet. The Last of Us. Prototype, which I loved for less defensible reasons. An open world I can get lost in for an evening is close to my favourite thing there is. Marvel Rivals, Valorant and League happen too, though mostly those are an excuse to be around friends.',
  ],
};

export const anime = {
  eyebrow: 'Also true',
  title: 'Mostly seinen',
  body: [
    'Mostly seinen, some shonen when it earns it. What I am after is the same thing I am after in a game or a paper, which is a piece of work willing to sit with a difficult idea rather than resolve it early.',
    'I will follow almost anything that is genuinely introspective, that takes its own premise seriously and does not flinch from where it leads. It is the closest thing I have to a reliable test of whether something was made carefully.',
  ],
};

export const travel = {
  eyebrow: 'Also true',
  title: 'I travel alone, on purpose',
  body: [
    'Mountains, weather that most people would call bad, and nights. Somewhere far enough out that the sky is the largest thing in view and there is nothing to do but look at it.',
    'The moon, and past it whatever is further out. It is the same pull that has me driving four hours to photograph a part of the galaxy I will never get closer to, and it is where most of my actual thinking gets done.',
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
