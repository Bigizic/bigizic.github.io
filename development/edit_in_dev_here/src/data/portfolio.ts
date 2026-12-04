// All the words on the portfolio live here, so content changes don't touch layout code.

export const contact = {
  email: 'isaac@isaacajibola.com',
  github: 'https://github.com/bigizic',
  linkedin: 'https://www.linkedin.com/in/oliiver',
  x: 'https://x.com/smallsilverback',
  directory: 'https://linktree.isaacajibola.com',
};

export type Row = {
  title: string;
  meta: string;
  points: string[];
  stamp: { label: string; tone: 'done' | 'live' | 'link'; href?: string };
};

export const work: Row[] = [
  {
    title: 'Reedapt',
    meta: 'Backend Engineer · Dec 2025 – Apr 2026',
    points: ['Led the dubbing software.', 'Led the editor software.'],
    stamp: { label: 'Shipped', tone: 'done' },
  },
  {
    title: 'ALX Africa',
    meta: 'Backend Developer, Intern · Oct 2023 – Mar 2024',
    points: [
      'Built and maintained backend systems in Python and JavaScript.',
      'Added caching and queues to make apps faster and scale.',
      'Wrote unit tests and shipped software in a team.',
    ],
    stamp: { label: 'Completed', tone: 'done' },
  },
];

export type Store = { name: string; url?: string; host: string; blurb: string; live: boolean };

export const shopify: Store[] = [
  {
    name: 'UNK-NOWN',
    url: 'https://unk-nown.com',
    host: 'unk-nown.com',
    blurb: "Storefront build with the brand's Shopify team.",
    live: true,
  },
  {
    name: 'Clubzira',
    url: 'https://clubzira.com',
    host: 'clubzira.com',
    blurb: "Storefront build with the brand's Shopify team.",
    live: true,
  },
  {
    name: 'Next drop',
    host: 'Coming soon',
    blurb: "A new store I'm building right now. Launching soon.",
    live: false,
  },
];

export type Side = { label: string; title: string; blurb: string; url: string; all?: boolean };

export const sideProjects: Side[] = [
  {
    label: '3via',
    title: 'AI multiplayer trivia',
    blurb: 'Invite friends to a room, and AI writes the questions live.',
    url: 'https://3via.isaacajibola.com',
  },
  {
    label: 'Shelf Audio',
    title: 'PDF to audiobook',
    blurb: 'Upload a PDF, pick a voice and download it as an MP3.',
    url: 'https://shelf-audio.isaacajibola.com',
  },
  {
    label: 'Sign',
    title: 'Document signing',
    blurb: 'Send a document and collect signatures through invite links.',
    url: 'https://sign.isaacajibola.com',
  },
  {
    label: 'GitHub Stats',
    title: 'Stats for any GitHub user',
    blurb: 'Streaks, languages, repos and orgs for any username.',
    url: 'https://githubstats.isaacajibola.com',
  },
  {
    label: 'Blog',
    title: 'Notes and write-ups',
    blurb: 'What I learn while building, written down.',
    url: 'https://blog.isaacajibola.com',
  },
  {
    label: 'Directory',
    title: 'See everything →',
    blurb: 'Every subdomain I run, in one place.',
    url: 'https://linktree.isaacajibola.com',
    all: true,
  },
];

export const projects: Row[] = [
  {
    title: "BB Glow'd Natural",
    meta: 'E-commerce · Nov 2025',
    points: [
      'Next.js and TypeScript storefront with Redux.',
      'Node, Express and MongoDB API with a custom admin for products and orders.',
      'Paystack payments and Mailgun email.',
    ],
    stamp: { label: 'Visit ↗', tone: 'link', href: 'https://bbglownatural.com' },
  },
  {
    title: 'Tohanniees Beauty Booking',
    meta: 'Booking system · Sep – Oct 2025',
    points: [
      'Appointment booking with a live availability calendar.',
      'Automatic confirmation and reminder emails, rescheduling and cancellation.',
      'Built and shipped in two weeks.',
    ],
    stamp: { label: 'Visit ↗', tone: 'link', href: 'https://beauty.tohannieesskincare.com' },
  },
  {
    title: 'The Link Hangouts',
    meta: 'Event ticketing · Jun – Jul 2025',
    points: [
      'Ticket sales with QR code tickets and live availability.',
      'Merch shop with cart, checkout, stock and order tracking.',
      'Accounts, Paystack payments and email campaigns.',
    ],
    stamp: { label: 'Visit ↗', tone: 'link', href: 'https://thelinkhangout.com' },
  },
  {
    title: 'Tohanniees Skincare',
    meta: 'E-commerce · Nov 2024 – Jan 2025',
    points: [
      'Skincare store with product filters across kits, oils, creams and soaps.',
      'Express and MongoDB API with caching and Paystack payments.',
      'Email marketing to 700+ subscribers.',
    ],
    stamp: { label: 'Visit ↗', tone: 'link', href: 'https://tohannieesskincare.com' },
  },
];

export type SkillGroup = { title: string; blurb: string; key: string[]; rest: string[] };

export const skills: SkillGroup[] = [
  {
    title: 'Languages & databases',
    blurb: 'What production systems run on.',
    key: ['Python', 'TypeScript'],
    rest: ['JavaScript', 'C', 'C# / .NET', 'Bash', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite'],
  },
  {
    title: 'Frameworks',
    blurb: 'APIs and product interfaces.',
    key: ['React', 'Node.js'],
    rest: ['Express', 'FastAPI', 'Django', 'Flask', 'Redux', 'PyTorch', 'pandas', 'scikit-learn'],
  },
  {
    title: 'Tools & platforms',
    blurb: 'Cloud, deploys and collaboration.',
    key: ['Shopify', 'AWS'],
    rest: ['Google Cloud', 'Vercel', 'Git', 'Mailgun', 'Trello'],
  },
];

export const schools = [
  {
    org: 'ALX Africa',
    title: 'Diploma, Software Engineering',
    period: 'Jan 2023 – Mar 2024',
    points: [
      'Full-stack web development and programming fundamentals',
      'AWS system administration and scalable backends',
      'Algorithms, databases and team delivery',
    ],
  },
  {
    org: 'Federal University Oye-Ekiti',
    title: 'BSc, Mechatronics Engineering',
    period: '2019 – 2022',
    points: [
      'Computer-aided design and systems thinking',
      'Mechanics of materials and metallurgy',
      'Power electronics foundations',
    ],
  },
];

export const certs = [
  {
    title: 'Machine Learning with Python',
    meta: 'Coursera · IBM · Sep 2024',
    url: 'https://www.coursera.org/account/accomplishments/verify/YFK98VC7AC8K',
  },
  {
    title: 'Backend Engineering Specialization',
    meta: 'ALX Africa · Oct 2023 – Mar 2024',
    url: 'https://intranet.alxswe.com/certificates/HEL9sPXFJY',
  },
];
