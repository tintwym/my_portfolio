export const site = {
  name: 'Tint Wai Yan Min',
  knownAs: 'Andrew',
  title: 'Full-Stack Developer',
  availability: 'Available for full-time roles in Singapore',
  headline: { lead: 'I build complete web products,', accent: 'from database to interface.' },
  heroLead:
    '3+ years of production experience. I work mainly in Java Spring Boot, React, and Next.js, building software that stays reliable when real people use it.',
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

/** Keep in the same order as the sections in HomePage. */
export const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
] as const;

export const mobileTabs = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

export const glance = {
  title: 'At a glance',
  items: [
    { label: 'Looking for', value: 'Full-stack developer', detail: 'Full-time roles in Singapore' },
    { label: 'Core stack', value: 'Spring Boot + React', detail: 'Java, TypeScript, Next.js, PostgreSQL' },
    { label: 'Experience', value: '3+ years in production', detail: 'Plus an internship at SSMC, Singapore' },
    { label: 'Education', value: 'NUS ISS', detail: 'Graduate Diploma in Systems Analysis' },
  ],
} as const;

export const about = {
  kicker: 'About',
  title: 'A little about me',
  body: [
    'I spent over three years building web applications for Japanese corporate clients before studying Systems Analysis at NUS and interning at SSMC in Singapore.',
    'That mix taught me to understand the business problem first, write things down clearly, and leave code the next developer can pick up. I enjoy owning a feature from the database schema to the final screen, and I am looking for a team where I can keep doing that.',
  ],
  languages: [
    { name: 'Burmese', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Mandarin', level: 'Advanced' },
    { name: 'Japanese', level: 'Intermediate' },
  ],
} as const;

export const experience = {
  kicker: 'Experience',
  title: 'Where I have worked',
  roles: [
    {
      title: 'Full-Stack Developer',
      company: 'Freelance and independent projects',
      place: 'Remote',
      period: 'Sep 2025 – Present',
      summary: 'Taking HR, travel, and commerce products from first idea to live deployment.',
      bullets: [
        'Design Spring Boot APIs on PostgreSQL with multi-tenant data isolation, booking conflict checks, and idempotent payment handling.',
        'Build customer-facing apps and admin dashboards in Next.js and TypeScript, plus cross-platform apps in Flutter.',
        'Cover core business rules with automated tests, package services in Docker, and deploy to Vercel, Render, and Neon.',
      ],
      stack: ['Spring Boot', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'Flutter'],
    },
    {
      title: 'Software Engineer Intern',
      company: 'Systems on Silicon Manufacturing Company (SSMC)',
      place: 'Singapore',
      period: 'Mar 2025 – Jul 2025',
      summary: 'Worked on data pipelines and integrations for enterprise production systems.',
      bullets: [
        'Migrated legacy Bash and Shell ETL scripts toward modular Python for high-volume production logs, improving maintainability and reducing processing latency in measured pipeline runs.',
        'Built data integration endpoints bridging iSMRT and SAP ERP flows to reduce manual reconciliation effort.',
        'Supported CI/CD on AWS and Azure and Docker packaging for backend services, helping surface bottlenecks before release.',
        'Assisted with C# and .NET internal tooling.',
      ],
      stack: ['Python', 'ETL', 'SAP ERP', 'Docker', 'AWS', 'Azure', 'C#'],
    },
    {
      title: 'Full-Stack Developer',
      company: 'Scala Communication',
      place: 'Myanmar · Japan-based company',
      period: 'Jan 2020 – Dec 2023',
      summary: 'Built and maintained production web applications for Japanese corporate clients.',
      bullets: [
        'Developed Laravel modules covering CRUD, REST APIs, business logic, and validation.',
        'Delivered responsive Vue.js components with state handling and API integration for day-to-day workflows.',
        'Implemented Node.js services and REST endpoints for third-party and internal integrations.',
        'Designed and optimised MySQL and MariaDB schemas and queries, working in Agile sprints with code review.',
      ],
      stack: ['Laravel', 'PHP', 'Vue.js', 'Node.js', 'MySQL', 'MariaDB'],
    },
  ],
} as const;

export const education = {
  title: 'Education',
  items: [
    {
      degree: 'Graduate Diploma in Systems Analysis',
      school: 'National University of Singapore (ISS)',
      period: 'Aug 2024 – Feb 2025',
      detail: 'Full-time. Systems analysis, software engineering, databases, web and Android development, and DevOps.',
    },
    {
      degree: 'Bachelor of Arts (English)',
      school: 'Yadanabon University',
      period: 'Sep 2014 – Dec 2018',
      detail: '',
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
  title: 'What I bring to a team',
  strengths: [
    {
      title: 'Backend and APIs',
      body: 'REST APIs with clear business rules, secure sign-in, and data that stays consistent under concurrent use.',
      proof: 'Novora, An Việt, Pixel Tech',
      items: ['Java', 'Spring Boot', 'PHP / Laravel', 'Node.js', 'Python', 'FastAPI', 'C# (foundational)', 'REST APIs', 'JWT / OAuth basics'],
    },
    {
      title: 'Frontend',
      body: 'Responsive, typed interfaces for customers and internal teams, including multilingual products.',
      proof: 'Scala Communication, Meridian, Pixel Tech',
      items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
    },
    {
      title: 'Data',
      body: 'Relational schema design, migrations, and query tuning for transactional systems.',
      proof: 'Scala Communication, Novora, SpiceRoute',
      items: ['PostgreSQL', 'MySQL / MariaDB', 'SQL optimisation', 'Flyway', 'Supabase', 'Firebase'],
    },
    {
      title: 'Delivery and mobile',
      body: 'Containerised services, automated tests, and CI, with mobile clients when a product needs them.',
      proof: 'SSMC, An Việt, SpiceRoute',
      items: ['Git / GitHub', 'Docker', 'CI/CD (GitHub Actions)', 'AWS (EC2, S3 foundational)', 'Agile / Scrum', 'Flutter', 'Dart', 'Kotlin / Android'],
    },
  ],
} as const;

export type ProjectLink = { label: string; href: string };

type ProjectBase = {
  name: string;
  stack: readonly string[];
  summary: string;
  repos: readonly ProjectLink[];
  demo?: string;
  /** Set to true while the hosted backend is down; the demo link is hidden. */
  demoOffline?: boolean;
};

export type FeaturedProject = ProjectBase & {
  id: string;
  shortName: string;
  domain: string;
  image: string;
  imageAlt: string;
  highlights: readonly string[];
  facts: readonly { value: string; label: string }[];
  architecture: readonly { layer: string; tech: string }[];
  decisions: readonly { title: string; problem: string; solution: string }[];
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
  intro: string;
  featured: readonly FeaturedProject[];
  moreTitle: string;
  more: readonly CompactProject[];
} = {
  kicker: 'Projects',
  title: 'Products I have built',
  intro: 'Try a live demo, read the code, or open a case study to see the engineering behind it.',
  featured: [
    {
      id: 'novora',
      name: 'Novora HRMS',
      shortName: 'Novora',
      domain: 'HR and payroll',
      stack: ['Spring Boot', 'Next.js', 'TypeScript', 'PostgreSQL', 'Flyway'],
      summary:
        'A multi-company HR platform covering attendance, leave, payroll, expense claims, and recruitment, with role-based portals for admins, HR, and staff.',
      highlights: [
        'Keeps every company’s data separate automatically at the database query layer.',
        'Syncs employee changes to a companion CRM without losing updates when it is offline.',
      ],
      facts: [
        { value: '50+', label: 'automated tests' },
        { value: '20+', label: 'API controllers' },
        { value: 'Multi-tenant', label: 'architecture' },
      ],
      architecture: [
        { layer: 'Web app', tech: 'Next.js on Vercel' },
        { layer: 'API', tech: 'Spring Boot on Render' },
        { layer: 'Database', tech: 'PostgreSQL on Neon' },
        { layer: 'Integrations', tech: 'CRM and accounting' },
      ],
      decisions: [
        {
          title: 'Tenant isolation by default',
          problem: 'One forgotten filter in a query could expose another company’s employee records.',
          solution: 'A request filter resolves the signed-in user’s company, and Hibernate adds that tenant to queries and new rows automatically.',
        },
        {
          title: 'Reliable sync with the CRM',
          problem: 'Employee updates could be lost while the CRM service was asleep or redeploying.',
          solution: 'Changes go into an outbox queue and are retried with growing delays. A full reconcile covers anything that still fails.',
        },
        {
          title: 'Trusted service-to-service calls',
          problem: 'A captured or forged request could be used to read employee data.',
          solution: 'Workspaces link through a single-use code, and every request carries an HMAC signature with a timestamp to block tampering and replay.',
        },
        {
          title: 'AI help without personal data',
          problem: 'Employees ask routine policy questions, but HR records should stay private.',
          solution: 'The policy assistant answers only from company settings such as leave types and holidays, and sends no personal data to the model.',
        },
      ],
      image: '/images/novora.jpg',
      imageAlt: 'Novora HRMS home page with a preview of the HR dashboard',
      repos: [repo('Backend', 'novora_backend'), repo('Frontend', 'novora_frontend')],
      demo: 'https://novora-hrms.vercel.app/',
    },
    {
      id: 'an-viet',
      name: 'An Việt Travel',
      shortName: 'An Việt',
      domain: 'Travel booking',
      stack: ['Spring Boot', 'Next.js', 'TypeScript', 'PostgreSQL', 'Gemini'],
      summary:
        'A booking platform for Vietnam tours and homestays, with a guest site and a staff console for bookings, finance, and operations.',
      highlights: [
        'Prevents double bookings across homestays, bundled packages, and tour seats.',
        'Plans trips with Gemini and falls back to the catalogue when the AI is unavailable.',
      ],
      facts: [
        { value: '30+', label: 'automated tests' },
        { value: '3', label: 'languages' },
        { value: 'CI', label: 'on GitHub Actions' },
      ],
      architecture: [
        { layer: 'Guest and staff apps', tech: 'Next.js on Vercel' },
        { layer: 'API', tech: 'Spring Boot on Render' },
        { layer: 'Database', tech: 'PostgreSQL on Neon' },
        { layer: 'AI', tech: 'Gemini' },
      ],
      decisions: [
        {
          title: 'No double bookings',
          problem: 'The same homestay can be booked on its own or inside a package.',
          solution: 'Confirming a booking checks for overlapping stays and removes bundled homestays from search. Tour bookings cannot exceed available seats.',
        },
        {
          title: 'An AI planner that always answers',
          problem: 'Model calls can fail, and open AI endpoints can run up costs.',
          solution: 'Trip planning is rate limited and builds an itinerary from the catalogue whenever Gemini does not return one.',
        },
        {
          title: 'Recommendations guests can understand',
          problem: 'Generic suggestions are easy to ignore.',
          solution: 'A scoring model weighs past bookings, saved items, browsing, and preferences, and shows the strongest reason for each pick.',
        },
        {
          title: 'Money flows under test',
          problem: 'Cancellations, refunds, credits, and loyalty points can easily drift out of sync.',
          solution: 'Integration tests cover these flows end to end, and GitHub Actions runs them on every push to the main branches.',
        },
      ],
      image: '/images/viet-stay.jpg',
      imageAlt: 'An Việt home page introducing Vietnam tours and Da Nang stays',
      repos: [
        repo('Backend', 'viet-stay-backend'),
        repo('Frontend', 'viet-stay-frontend'),
        repo('Admin', 'viet-stay-admin'),
      ],
      demo: 'https://viet-stay.vercel.app/',
    },
    {
      id: 'pixel-tech',
      name: 'Pixel Tech',
      shortName: 'Pixel Tech',
      domain: 'E-commerce',
      stack: ['Spring Boot', 'Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
      summary:
        'An electronics store for Yangon with search, cart, checkout, orders, and a separate admin dashboard.',
      highlights: [
        'Turns each payment into exactly one order, even when Stripe sends the event twice.',
        'Offers natural-language product search and bundle suggestions powered by Gemini.',
      ],
      facts: [
        { value: 'Idempotent', label: 'checkout' },
        { value: 'Stripe', label: 'webhooks' },
        { value: '25+', label: 'automated tests' },
      ],
      architecture: [
        { layer: 'Store and admin', tech: 'Next.js on Vercel' },
        { layer: 'API', tech: 'Spring Boot on Render' },
        { layer: 'Database', tech: 'PostgreSQL on Neon' },
        { layer: 'Services', tech: 'Stripe, Gemini, Cloudinary' },
      ],
      decisions: [
        {
          title: 'One payment, one order',
          problem: 'The Stripe webhook and the post-checkout confirmation can arrive at the same time.',
          solution: 'A unique constraint on the checkout session makes fulfilment idempotent across server instances, and Stripe calls stay outside the database transaction.',
        },
        {
          title: 'Safe stock updates',
          problem: 'Two shoppers can pay for the last item at once.',
          solution: 'Row-level locks protect stock changes. If stock runs out after payment, the order is kept and flagged for staff.',
        },
        {
          title: 'Controlled AI usage',
          problem: 'Public AI features expose the API key to abuse and unpredictable cost.',
          solution: 'All calls pass through the backend with per-client and global rate limits, and search results are checked against real catalogue items.',
        },
        {
          title: 'Predictable order tracking',
          problem: 'An order could be moved back to an earlier delivery stage by mistake.',
          solution: 'Delivery status only moves forward, and completed or cancelled orders are locked.',
        },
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
      id: 'meridian',
      name: 'Meridian Event Planner',
      shortName: 'Meridian',
      domain: 'Event planning',
      stack: ['Next.js', 'TypeScript', 'Express', 'Supabase', 'Gemini'],
      summary:
        'A planning app for Singapore and destination weddings that brings venues, pricing, schedules, and guest RSVPs into one place.',
      highlights: [
        'Catches overlapping venue bookings on a day timeline and totals the package price.',
        'Generates event proposals with Gemini and exports them to PDF or calendar.',
      ],
      facts: [
        { value: 'Vite → Next.js', label: 'migration' },
        { value: 'PDF + ICS', label: 'export' },
        { value: 'RSVP', label: 'links for guests' },
      ],
      architecture: [
        { layer: 'Web app', tech: 'Next.js on Vercel' },
        { layer: 'API', tech: 'Express inside Next.js' },
        { layer: 'Database', tech: 'Supabase' },
        { layer: 'AI', tech: 'Gemini' },
      ],
      decisions: [
        {
          title: 'Conflict-free schedules',
          problem: 'Events that run past midnight are easy to double book.',
          solution: 'The timeline checks same-day and overnight overlaps per venue, and splits multi-night stays without counting the price twice.',
        },
        {
          title: 'Proposals with a safety net',
          problem: 'A failed AI request would leave a couple without a plan.',
          solution: 'When Gemini is unavailable or errors, the API returns a template proposal matched to the event type.',
        },
        {
          title: 'Migration without a rewrite',
          problem: 'Moving from Vite to Next.js put a working Express API at risk.',
          solution: 'An adapter runs the existing Express routes inside Next.js, so the API and React components carried over.',
        },
        {
          title: 'Exports that work anywhere',
          problem: 'Some browsers block the print window used for PDF export.',
          solution: 'A built-in generator writes a paginated PDF directly when the print window is blocked.',
        },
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
      stack: ['Flutter', 'Riverpod', 'Supabase', 'Gemini'],
      summary:
        'Recipe app for web and mobile in five languages. Replaced a separate FastAPI server with Supabase and row-level security, and added AI recipe generation and streaming chat.',
      repos: [repo('Source code', 'spiceroute-flutter')],
      demo: 'https://spiceroute-recipe.vercel.app/',
      demoOffline: true,
    },
    {
      name: 'Home Mart',
      stack: ['Spring Boot', 'Next.js', 'PostgreSQL', 'Stripe'],
      summary:
        'Marketplace for furniture and home goods where people list items, chat with sellers, and check out. One API serves web, admin, and mobile, with passkeys and two-factor sign-in.',
      repos: [repo('Backend', 'home_mart_backend'), repo('Frontend', 'home_mart_client_frontend')],
      demo: 'https://home-mart-mm.vercel.app/',
      demoOffline: true,
    },
    {
      name: 'MovieVerse',
      label: 'NUS team project',
      stack: ['Spring Boot', 'Next.js', 'Kotlin', 'Python'],
      summary:
        'Movie discovery app with watchlists, ratings, and reviews. Contributed Spring Boot services and coordinated integration with the web, Android, and Python components.',
      repos: [repo('Backend', 'movie_verse_backend'), repo('Frontend', 'movie_verse_frontend')],
      demo: 'https://movieverse-team8.vercel.app/',
    },
    {
      name: 'Memory Game',
      label: 'NUS team project',
      stack: ['Kotlin', 'Android', 'ASP.NET Core'],
      summary:
        'Android card-matching game backed by a C# API that handles sign-in, user accounts, and scores.',
      repos: [repo('Backend', 'memory_game_backend'), repo('Android', 'memory_game_frontend')],
    },
  ],
};

export const contact = {
  kicker: 'Contact',
  title: 'Hiring a full\u2011stack developer?',
  subtext:
    'I would be glad to hear about your team and the role. Send a message or reach me directly. I typically reply within one to two business days.',
  links: [
    { type: 'email' as const, label: site.email, href: `mailto:${site.email}` },
    { type: 'phone' as const, label: site.phone, href: `tel:${site.phone.replace(/\s+/g, '')}` },
    {
      type: 'linkedin' as const,
      label: 'LinkedIn',
      href: site.linkedin,
    },
    { type: 'github' as const, label: 'GitHub', href: site.github },
  ],
};
