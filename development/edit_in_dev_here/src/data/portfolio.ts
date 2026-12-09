// All the words on the portfolio live here, so content changes don't touch layout code.

export const contact = {
  email: 'isaac@isaacajibola.com',
  github: 'https://github.com/bigizic',
  githubHandle: 'bigizic',
  linkedin: 'https://www.linkedin.com/in/isaac-ajibola',
  linkedinHandle: 'isaac-ajibola',
  x: 'https://x.com/smallsilverback',
  xHandle: '@smallsilverback',
  directory: 'https://linktree.isaacajibola.com',
};

// The label on the cover, page 00.
export const cover = {
  name: 'Isaac Olalekan AJIBOLA',
  occupation: 'Software engineer',
  qualification: 'Diploma, Software Engineering',
};

export const hello = {
  intro: "I'm Isaac Olalekan AJIBOLA, a software engineer.",
};

export const ngsell = {
  url: 'https://ngsell.com',
  role: 'Founder & engineer · 2026 – now',
  blurb:
    'An online store builder for Nigerian businesses, with an assistant that does the work. Add products, take payments in naira and track orders, just by chatting or sending a voice note.',
};

export type Entry = {
  title: string;
  url?: string;
  meta?: string;
  stamp?: string;
  soon?: boolean;
  blurb?: string;
  points?: string[];
};

export const experience: Entry[] = [
  {
    title: 'Ngsell',
    url: 'https://ngsell.com',
    meta: 'Founder · 2026 – now',
    stamp: 'Live',
  },
  {
    title: 'Reedapt',
    meta: 'Backend Engineer · Dec 2025 – Apr 2026',
    stamp: 'Shipped',
    points: ['Led the dubbing and editor software.'],
  },
  {
    title: 'ALX Africa',
    meta: 'Backend Developer, Intern · Oct 2023 – Mar 2024',
    stamp: 'Completed',
    points: [
      'Built and maintained backend systems in Python and JavaScript.',
      'Added caching and queues to make apps faster and scale.',
      'Wrote unit tests and shipped software in a team.',
    ],
  },
];

export const shopifyStores: Entry[] = [
  { title: 'UNK-NOWN', url: 'https://unk-nown.com', stamp: 'Live', blurb: "Storefront build with the brand's Shopify team." },
  { title: 'Clubzira', url: 'https://clubzira.com', stamp: 'Live', blurb: "Storefront build with the brand's Shopify team." },
  { title: 'Next drop', stamp: 'Soon', soon: true, blurb: "A new store I'm building right now. Launching soon." },
];

export const sideProjects: Entry[] = [
  { title: '3via', url: 'https://3via.isaacajibola.com', blurb: 'AI multiplayer trivia. Invite friends, and AI writes the questions live.' },
  { title: 'Shelf Audio', url: 'https://shelf-audio.isaacajibola.com', blurb: 'Turn a PDF into an audiobook MP3 in the voice you pick.' },
  { title: 'GitHub Stats', url: 'https://githubstats.isaacajibola.com', blurb: 'Streaks, languages, repos and orgs for any GitHub user.' },
];

// In this order: three to a page on a computer, two on a phone.
export const freelanceProjects: Entry[] = [
  {
    title: "BB Glow'd Natural",
    url: 'https://bbglownatural.com',
    meta: 'E-commerce · Nov 2025',
    points: [
      'Next.js and TypeScript storefront with Redux.',
      'Node, Express and MongoDB API with a custom admin for products and orders.',
      'Paystack payments and Mailgun email.',
    ],
  },
  {
    title: 'Octagon Elite League',
    url: 'https://oelleague.xyz',
    meta: 'MMA league platform',
    points: [
      'Fighter sign-up with fighter cards.',
      'Elo rankings across divisions, plus pound-for-pound.',
      'Champions, records, Hall of Fame, events and results.',
    ],
  },
  {
    title: 'The Rag Circle',
    url: 'https://theragcircle.com',
    meta: 'Community & events · Lagos',
    points: ['Site for a Lagos healing and culture community.', 'Event tickets, membership and a mailing list.'],
  },
  {
    title: 'Tohanniees Panty Pure',
    url: 'https://tohannieespantypure.com',
    meta: 'E-commerce · 2026', // TODO: confirm the months
    points: [
      'Store for an underwear wash, with a bag and checkout.',
      'Benefits and how-to-use sections that sell the product.',
      'Newsletter sign-up and WhatsApp contact.',
    ],
  },
  {
    title: 'Tohanniees Beauty Booking',
    url: 'https://beauty.tohannieesskincare.com',
    meta: 'Booking system · Sep – Oct 2025',
    points: [
      'Appointment booking with a live availability calendar.',
      'Reminder emails, rescheduling and cancellation.',
      'Built and shipped in two weeks.',
    ],
  },
  {
    title: 'The Link Hangouts',
    url: 'https://thelinkhangout.com',
    meta: 'Event ticketing · Jun – Jul 2025',
    points: [
      'QR code ticket sales with live availability.',
      'Merch shop with cart, checkout and order tracking.',
      'Accounts, Paystack payments and email campaigns.',
    ],
  },
  {
    title: 'Tohanniees Skincare',
    url: 'https://tohannieesskincare.com',
    meta: 'E-commerce · Nov 2024 – Jan 2025',
    points: [
      'Store with filters for kits, oils, creams and soaps.',
      'Express and MongoDB API with caching and Paystack.',
      'Email marketing to 700+ subscribers.',
    ],
  },
];

export type SkillGroup = { title: string; key: string[]; rest: string[] };

export const skills: SkillGroup[] = [
  {
    title: 'Languages & databases',
    key: ['Python', 'TypeScript'],
    rest: ['JavaScript', 'C', 'C# / .NET', 'Bash', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite'],
  },
  {
    title: 'Frameworks',
    key: ['React', 'Node.js'],
    rest: ['Express', 'FastAPI', 'Django', 'Flask', 'Redux', 'PyTorch', 'pandas', 'scikit-learn'],
  },
  {
    title: 'Tools & platforms',
    key: ['Shopify', 'AWS'],
    rest: ['Google Cloud', 'Vercel', 'Git', 'Mailgun', 'Trello'],
  },
];

export const education: Entry[] = [
  {
    title: 'ALX Africa',
    meta: 'Diploma, Software Engineering · Jan 2023 – Mar 2024',
    points: [
      'Full-stack web development and programming fundamentals',
      'AWS system administration and scalable backends',
      'Algorithms, databases and team delivery',
    ],
  },
  {
    title: 'Federal University Oye-Ekiti',
    meta: 'BSc, Mechatronics Engineering · 2019 – 2022',
    points: [
      'Computer-aided design and systems thinking',
      'Mechanics of materials and metallurgy',
      'Power electronics foundations',
    ],
  },
];

export const certificates: Entry[] = [
  {
    title: 'Machine Learning with Python',
    url: 'https://www.coursera.org/account/accomplishments/verify/YFK98VC7AC8K',
    meta: 'Coursera · IBM · Sep 2024',
  },
  {
    title: 'Backend Engineering Specialization',
    url: 'https://intranet.alxswe.com/certificates/HEL9sPXFJY',
    meta: 'ALX Africa · Oct 2023 – Mar 2024',
  },
];

// Sticker file names in public/art/stickers/{day,night}/, in the order they're stuck on the page.
export const hobbies = [
  { file: 'boxing', label: 'Boxing' },
  { file: 'lifting', label: 'Lifting' },
  { file: 'jogging', label: 'Jogging' },
  { file: 'drawing', label: 'Drawing' },
  { file: 'singing', label: 'Singing' },
  { file: 'reading', label: 'Reading' },
  { file: 'anime', label: 'Watching anime' },
  { file: 'eating', label: 'Eating' },
  { file: 'gaming', label: 'Video games' },
  { file: 'coding', label: 'Coding' },
  { file: 'studying', label: 'Studying' },
  { file: 'soldering', label: 'Soldering' },
];
