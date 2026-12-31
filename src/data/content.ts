export const site = {
  name: 'Tint Wai Yan Min',
  knownAs: 'Andrew',
  title: 'Full-Stack Developer · Spring Boot, React & Next.js',
  availability: 'Available for full-time roles',
  heroLead:
    'I build web products end to end, from database design and APIs to the interface people use. Looking for a full-stack role in Singapore.',
  email: 'tintwaiyanmin.sg@gmail.com',
  phone: '+65 9072 9943',
  linkedin: 'https://www.linkedin.com/in/tint-wai-yan-min-a689b430b/',
  github: 'https://github.com/tintwym',
  meta: {
    title: 'Tint Wai Yan Min (Andrew) — Full-Stack Developer | Singapore',
    description:
      'Tint Wai Yan Min (Andrew) — full-stack developer in Singapore. NUS Graduate Diploma in Systems Analysis. Java, Spring Boot, React, Next.js, TypeScript, PostgreSQL, Python, PHP, Laravel, Flutter.',
  },
} as const;

export type ResumeItem = {
  id: string;
  label: string;
  description: string;
  path: string;
  fileName: string;
  default?: boolean;
};

export const resumes: readonly ResumeItem[] = [
  {
    id: 'full-stack',
    label: 'Full-Stack Developer',
    description: 'Best for general software engineering roles',
    path: '/resumes/Tint_Wai_Yan_Min_Full_Stack_Resume.pdf',
    fileName: 'Tint_Wai_Yan_Min_Full_Stack_Resume.pdf',
    default: true,
  },
  {
    id: 'backend',
    label: 'Backend Engineer',
    description: 'APIs, Java, Spring Boot, Laravel, Python',
    path: '/resumes/Tint_Wai_Yan_Min_Backend_Resume.pdf',
    fileName: 'Tint_Wai_Yan_Min_Backend_Resume.pdf',
  },
  {
    id: 'frontend',
    label: 'Frontend Developer',
    description: 'React, TypeScript, and product-facing UI work',
    path: '/resumes/Tint_Wai_Yan_Min_Frontend_Resume.pdf',
    fileName: 'Tint_Wai_Yan_Min_Frontend_Resume.pdf',
  },
  {
    id: 'mobile',
    label: 'Mobile App Developer',
    description: 'Flutter, Kotlin, and cross-platform delivery',
    path: '/resumes/Tint_Wai_Yan_Min_Mobile_App_Developer_Resume.pdf',
    fileName: 'Tint_Wai_Yan_Min_Mobile_App_Developer_Resume.pdf',
  },
];

export function getDefaultResume(): ResumeItem {
  return resumes.find((resume) => resume.default) ?? resumes[0];
}

export const highlights = {
  items: [
    { value: '3+ years', label: 'Production experience' },
    { value: 'NUS ISS', label: 'Graduate Diploma' },
    { value: 'SSMC', label: 'Singapore internship' },
    { value: '4 languages', label: 'Burmese, English, Mandarin, Japanese' },
  ],
} as const;

/** Keep in the same order as the sections in HomePage. */
export const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
] as const;

export const mobileTabs = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

export const about = {
  kicker: 'About',
  title: 'A little about me',
  body: 'I spent over three years building web applications for Japanese corporate clients before studying Systems Analysis at NUS and interning at SSMC in Singapore. That mix taught me to understand the business problem first, write things down clearly, and leave code the next developer can pick up. I enjoy owning a feature from the database schema to the final screen, and I am looking for a team where I can keep doing that.',
} as const;

export const experience = {
  kicker: 'Experience',
  title: 'Work experience',
  roles: [
    {
      title: 'Full-Stack Developer',
      meta: 'Freelance and independent projects · Remote',
      period: 'Sep 2025 – Present',
      bullets: [
        {
          label: 'Backend',
          text: 'Design Spring Boot APIs on PostgreSQL for commerce and HR products, including multi-tenant data isolation, role-based access, and idempotent payment handling.',
        },
        {
          label: 'Frontend',
          text: 'Build customer-facing apps and admin dashboards in Next.js and TypeScript, plus cross-platform apps in Flutter.',
        },
        {
          label: 'Delivery',
          text: 'Cover core business rules with automated tests, package services in Docker, and deploy to Vercel, Render, and Neon.',
        },
      ],
    },
    {
      title: 'Software Engineer Intern',
      meta: 'Systems on Silicon Manufacturing Company (SSMC) · Singapore',
      period: 'Mar 2025 – Jul 2025',
      bullets: [
        {
          label: 'ETL',
          text: 'Migrated legacy Bash and Shell ETL scripts toward modular Python for high-volume production logs—improving maintainability and reducing processing latency in measured pipeline runs.',
        },
        {
          label: 'Integration',
          text: 'Built data integration endpoints bridging iSMRT and SAP ERP flows to reduce manual reconciliation effort.',
        },
        {
          label: 'DevOps',
          text: 'Supported CI/CD on AWS and Azure and Docker packaging for backend services; helped surface bottlenecks before release.',
        },
        {
          label: 'Tooling',
          text: 'Assisted with C# and .NET internal tooling in an enterprise environment.',
        },
      ],
    },
    {
      title: 'Full-Stack Developer',
      meta: 'Scala Communication · Myanmar (Japan-based company)',
      period: 'Jan 2020 – Dec 2023',
      bullets: [
        {
          label: 'Laravel / PHP',
          text: 'Built and maintained production modules—CRUD, REST APIs, business logic, and validation for Japanese corporate clients.',
        },
        {
          label: 'Vue.js',
          text: 'Delivered responsive UI components, state handling, and API integration for day-to-day product workflows.',
        },
        {
          label: 'Node.js',
          text: 'Implemented server-side features and REST endpoints for third-party and internal integrations.',
        },
        {
          label: 'Data and delivery',
          text: 'Designed and optimised MySQL and MariaDB schemas and queries; worked in Agile sprints with code review in a Japanese corporate workflow.',
        },
      ],
    },
  ],
} as const;

export const education = {
  kicker: 'Education',
  title: 'Education and certificates',
  items: [
    {
      degree: 'Graduate Diploma in Systems Analysis',
      school: 'National University of Singapore (ISS)',
      detail:
        'Aug 2024 – Feb 2025, full-time. Systems analysis, software engineering, databases, web and Android development, and DevOps, with team-built projects.',
    },
    {
      degree: 'Bachelor of Arts (English)',
      school: 'Yadanabon University',
      detail: 'Sep 2014 – Dec 2018.',
    },
  ],
  certifications: {
    title: 'Certificates',
    list: [
      'Web Application Development',
      'Android Application Development',
      'Agile Software Delivery',
      'Machine Learning',
      'Amazon DevOps',
    ],
  },
} as const;

export const skills = {
  kicker: 'Skills',
  title: 'Tools I work with',
  groups: [
    {
      title: 'Backend',
      items: [
        'Java',
        'Spring Boot',
        'PHP / Laravel',
        'Node.js',
        'Python',
        'FastAPI',
        'C# (foundational)',
        'REST APIs',
        'JWT / OAuth basics',
      ],
    },
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
    },
    {
      title: 'Data',
      items: ['PostgreSQL', 'MySQL / MariaDB', 'SQL optimisation', 'Flyway', 'Supabase', 'Firebase'],
    },
    {
      title: 'Mobile',
      items: ['Flutter', 'Dart', 'Kotlin / Android'],
    },
    {
      title: 'Tools and platforms',
      items: ['Git / GitHub', 'Docker', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3 foundational)', 'Agile / Scrum'],
    },
    {
      title: 'Languages',
      items: [
        'Burmese — native',
        'English — fluent / professional',
        'Chinese (Mandarin) — intermediate',
        'Japanese — intermediate',
      ],
    },
  ],
} as const;

export type ProjectLink = { label: string; href: string };

type ProjectBase = {
  name: string;
  stack: string;
  summary: string;
  repos: readonly ProjectLink[];
  demo?: string;
  /** Set to true while the hosted backend is down; the demo link is hidden. */
  demoOffline?: boolean;
};

export type FeaturedProject = ProjectBase & {
  image: string;
  imageAlt: string;
  highlights: readonly string[];
};

export type CompactProject = ProjectBase & {
  label?: string;
};

const repo = (label: string, name: string): ProjectLink => ({
  label,
  href: `https://github.com/tintwym/${name}`,
});

export const projects: {
  kicker: string;
  title: string;
  featured: readonly FeaturedProject[];
  moreTitle: string;
  more: readonly CompactProject[];
} = {
  kicker: 'Projects',
  title: 'Selected work',
  featured: [
    {
      name: 'Novora HRMS',
      stack: 'Spring Boot · Next.js · PostgreSQL · Flyway',
      summary:
        'A multi-company HR platform covering attendance, leave, payroll, expense claims, and recruitment, with separate portals for admins, HR, and staff.',
      highlights: [
        'Isolated each company’s data with Hibernate tenant filtering, so queries are scoped automatically.',
        'Synced employee changes to a companion CRM using one-time link codes and HMAC-signed requests that resist replay.',
        'Covered payroll calculation, leave accrual, tenancy, and the CRM integration with automated tests.',
      ],
      image: '/images/novora.jpg',
      imageAlt: 'Novora HRMS home page with a preview of the HR dashboard',
      repos: [repo('Backend', 'novora_backend'), repo('Frontend', 'novora_frontend')],
      demo: 'https://novora-hrms.vercel.app/',
    },
    {
      name: 'Pixel Tech',
      stack: 'Spring Boot · Next.js · PostgreSQL · Stripe',
      summary:
        'An electronics store for Yangon with search, cart, checkout, orders, and a separate admin dashboard.',
      highlights: [
        'Made Stripe order fulfilment idempotent, so a repeated webhook cannot create a duplicate order.',
        'Used row-level locks when deducting stock and flagged shortages for staff after payment.',
        'Added Gemini-powered product search and bundle suggestions behind the API, keeping the key off the client.',
      ],
      image: '/images/pixel-tech.jpg',
      imageAlt: 'Pixel Tech storefront showing phones, earbuds, and a laptop with prices',
      repos: [
        repo('Backend', 'pixel-tech-backend'),
        repo('Frontend', 'pixel-tech-frontend'),
        repo('Admin', 'pixel-tech-admin'),
      ],
      demo: 'https://pixel-tech-mm.vercel.app/',
    },
    {
      name: 'Meridian Event Planner',
      stack: 'Next.js · Express · Supabase · Gemini',
      summary:
        'A planning app for Singapore and destination weddings that brings venues, pricing, schedules, and guest RSVPs into one place.',
      highlights: [
        'Built a day timeline that detects overlapping bookings at the same venue and calculates package totals.',
        'Generated event proposals with Gemini, falling back to a template when the AI service is unavailable.',
        'Moved the app from Vite to Next.js while keeping the existing Express API, and added PDF and calendar export.',
      ],
      image: '/images/event-planner.jpg',
      imageAlt: 'Meridian event planning home page with a seaside wedding venue',
      repos: [repo('Source code', 'meridian_client')],
      demo: 'https://meridian-atelier-club.vercel.app/',
    },
  ],
  moreTitle: 'More projects',
  more: [
    {
      name: 'SpiceRoute',
      stack: 'Flutter · Riverpod · Supabase · Gemini',
      summary:
        'Recipe app for web and mobile in five languages. Replaced a separate FastAPI server with Supabase and row-level security, and added AI recipe generation and streaming chat.',
      repos: [repo('Source code', 'spiceroute-flutter')],
      demo: 'https://spiceroute-recipe.vercel.app/',
      demoOffline: true,
    },
    {
      name: 'Home Mart',
      stack: 'Spring Boot · Next.js · PostgreSQL · Stripe',
      summary:
        'Local marketplace where people list items, chat with sellers, and check out. One API serves web, admin, and mobile, with passkeys and two-factor sign-in.',
      repos: [repo('Backend', 'home_mart_backend'), repo('Frontend', 'home_mart_client_frontend')],
      demo: 'https://home-mart-mm.vercel.app/',
      demoOffline: true,
    },
    {
      name: 'MovieVerse',
      label: 'NUS team project',
      stack: 'Spring Boot · Next.js · Kotlin · Python',
      summary:
        'Movie discovery app with watchlists, ratings, and reviews. Contributed Spring Boot services and coordinated integration with the web, Android, and Python components.',
      repos: [repo('Backend', 'movie_verse_backend'), repo('Frontend', 'movie_verse_frontend')],
      demo: 'https://movieverse-team8.vercel.app/',
    },
    {
      name: 'Memory Game',
      label: 'NUS team project',
      stack: 'Kotlin · Android · ASP.NET Core',
      summary:
        'Android card-matching game backed by a C# API that handles sign-in, user accounts, and scores.',
      repos: [repo('Backend', 'memory_game_backend'), repo('Android', 'memory_game_frontend')],
    },
  ],
};

export const contact = {
  kicker: 'Contact',
  title: "Let's talk",
  subtext:
    'Hiring for a full-stack role or have a question about my work? Send a message or reach me directly. I typically reply within one to two business days.',
  links: [
    { type: 'phone' as const, label: site.phone, href: `tel:${site.phone.replace(/\s+/g, '')}` },
    { type: 'email' as const, label: site.email, href: `mailto:${site.email}` },
    {
      type: 'linkedin' as const,
      label: 'Tint Wai Yan Min — LinkedIn',
      href: site.linkedin,
    },
    { type: 'github' as const, label: 'github.com/tintwym', href: site.github },
  ],
};
