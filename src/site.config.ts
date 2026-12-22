/** Site-wide settings. Edit here rather than in components. */
export const site = {
  name: 'Mason O. Smith',
  shortName: 'Mason Smith',
  title: 'PhD, Systems Engineering · Human-Robot Interaction & AI',
  tagline: 'I build autonomous agents that understand how real, biased humans decide.',
  description:
    'Mason O. Smith holds a PhD in Systems Engineering from Arizona State University and researches human-robot interaction, multi-agent reinforcement learning, and cognitive models of human decision-making.',
  /** Shown in the hero. Confirm wording before launch. */
  openTo: 'Open to research and engineering roles in human-robot interaction, reinforcement learning, and human-centered AI.',
  email: 'mosmith.personal@gmail.com',
  affiliation: 'Arizona State University',
  lab: { name: 'RISE Lab', url: '' },
  links: {
    scholar: 'https://scholar.google.com/citations?user=qtBobksAAAAJ&hl=en',
    github: 'https://github.com/mosmith3asu',
    linkedin: '', // add your LinkedIn URL to show the icon
  },
  /** Set to the file name in public/ once the updated CV is uploaded, e.g. 'cv.pdf'. */
  cvFile: 'cv.pdf' as string,
  keywords: ['Reinforcement learning', 'Trust', 'Cognitive decision-making', 'Game theory', 'Human-robot interaction'],
};

export const nav = [
  { label: 'Home', href: '' },
  { label: 'Research', href: 'research' },
  { label: 'Publications', href: 'publications' },
  { label: 'Teaching', href: 'teaching' },
  { label: 'Personal', href: 'personal' },
  { label: 'CV', href: 'cv' },
];
