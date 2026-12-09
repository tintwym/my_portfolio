export const site = {
  name: 'Tint Wai Yan Min',
  knownAs: 'Andrew',
  title: 'Full-Stack Developer · APIs, React & systems',
  bestFit: 'Best fit: full-stack roles with Spring Boot + React (TypeScript).',
  location: 'Open to opportunities · Singapore',
  availability: 'Available for full-time roles',
  heroLead:
    'Building reliable APIs and product-facing UIs—open to full-stack roles in Singapore.',
  tagline:
    'Full-stack developer with commercial experience in Laravel and Vue, plus recent delivery in Java Spring Boot, React (TypeScript), Python FastAPI, and Flutter—shipping reliable APIs, clear contracts, and product-facing experiences.',
  email: 'tintwaiyanmin.sg@gmail.com',
  phone: '+65 9072 9943',
  linkedin: 'https://www.linkedin.com/in/tint-wai-yan-min-a689b430b/',
  github: 'https://github.com/tintwym',
  meta: {
    title: 'Tint Wai Yan Min (Andrew) — Full-Stack Developer | Singapore',
    description:
      'Tint Wai Yan Min (Andrew) — full-stack developer in Singapore. NUS Graduate Diploma in Systems Analysis. Java, Spring Boot, React, TypeScript, Python, FastAPI, PHP, Laravel, Flutter, APIs.',
    url: 'https://tint-wai-yan-min-portfolio.vercel.app',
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
    description: 'APIs, Java, Spring Boot, Python, FastAPI',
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
    { value: '3+ years', label: 'Production delivery' },
    { value: 'NUS ISS', label: 'Graduate Diploma' },
    { value: 'SSMC', label: 'Singapore internship' },
    { value: 'Spring · React · Next.js', label: 'Recent stack focus' },
  ],
} as const;

export const navLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
] as const;

export const mobileTabs = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'experience', href: '#experience', label: 'Exp' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

export const about = {
  kicker: 'About',
  title: 'Professional summary',
  blocks: [
    {
      title: 'Who I am',
      body: 'I am a full-stack developer with over three years of production experience, including work at a Japan-facing product company, a software engineering internship at SSMC (Python ETL and cloud DevOps), and a Graduate Diploma in Systems Analysis from NUS. I translate business goals into maintainable services, clear API contracts, and polished interfaces.',
    },
    {
      title: 'Career focus',
      body: 'I work end to end—APIs and data on the server, React and TypeScript on the client, and mobile when the product needs it. I care about maintainable code, reliable delivery, and handoffs the next developer can trust.',
    },
    {
      title: 'Core strengths',
      items: [
        'End-to-end ownership from schema to UI states',
        'Agile delivery with Git-based workflows and code review',
        'Clear written communication for stakeholders and cross-cultural teams',
      ],
    },
    {
      title: 'Industry expertise',
      body: 'Enterprise data integration (SSMC), electronics and grocery e-commerce, HR workflows, hospitality event planning, and AI-assisted product experiences—using Spring Boot, FastAPI, Laravel, React, Next.js, Vue, or Flutter depending on the product.',
    },
  ],
} as const;

export const experience = {
  kicker: 'Experience',
  title: 'Selected delivery experience',
  roles: [
    {
      title: 'Full-stack engineer — freelance and product projects',
      meta: 'Pixel Tech · Home Mart · Novora HRMS · Event Planner · SpiceRoute · freelance / remote',
      period: 'Sep 2025 – Present',
      bullets: [
        {
          label: 'Commerce',
          text: 'Shipped Pixel Tech and Home Mart end to end—Spring Boot APIs, TypeScript storefronts, inventory/admin flows, and checkout-adjacent paths.',
        },
        {
          label: 'Products',
          text: 'Built Novora HRMS workflows, an Event Planner with PDF/ICS export, and SpiceRoute (Flutter + FastAPI) for AI-assisted recipes.',
        },
        {
          label: 'Delivery',
          text: 'Owned schema-to-UI slices with public demos for recruiter review; details live in the Projects section.',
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
      title: 'Graduate Diploma — full-time study and cohort delivery',
      meta: 'National University of Singapore (ISS) · Systems Analysis',
      period: 'Aug 2024 – Feb 2025',
      bullets: [
        {
          label: 'Curriculum',
          text: 'Systems analysis, software engineering, databases, web and Android development, and DevOps practices.',
        },
        {
          label: 'Cohort delivery',
          text: 'Shipped team full-stack projects across Spring Boot, React, Kotlin, and C#—see MovieVerse and Memory Game under Projects.',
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
  title: 'Academic credentials',
  items: [
    {
      degree: 'Graduate Diploma in Systems Analysis',
      school: 'National University of Singapore (ISS)',
      detail: 'Aug 2024 – Feb 2025 — full-stack engineering, systems design, and agile delivery.',
    },
    {
      degree: 'Bachelor of Arts (English)',
      school: 'Yadanabon University',
      detail:
        'Sep 2014 – Dec 2018 — communication foundation supporting technical documentation and cross-functional collaboration.',
    },
  ],
  certifications: {
    degree: 'Certifications and continuing education',
    school: 'Selected highlights',
    detail: 'Issuer details and verification links are on my CV.',
    list: [
      { name: 'Web Application Development', meta: 'Certificate' },
      { name: 'Android Application Development', meta: 'Certificate' },
      { name: 'Agile Software Delivery', meta: 'Certificate' },
      { name: 'Machine Learning', meta: 'Certificate' },
      { name: 'Amazon DevOps', meta: 'Certificate' },
    ],
  },
} as const;

export const skills = {
  kicker: 'Skills',
  title: 'Capability map',
  groups: [
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Flutter'],
    },
    {
      title: 'Backend',
      items: [
        'Java',
        'Spring Boot',
        'PHP / Laravel',
        'Node.js',
        'Python',
        'FastAPI',
        'REST APIs',
        'JWT / OAuth basics',
      ],
    },
    {
      title: 'Data and mobile',
      items: ['MySQL / MariaDB', 'PostgreSQL', 'SQL optimisation', 'Kotlin / Android', 'C# (foundational)'],
    },
    {
      title: 'Tools and platforms',
      items: [
        'Git / GitHub',
        'Docker',
        'CI/CD (GitHub Actions)',
        'Firebase',
        'Supabase',
        'AWS (EC2, S3 foundational)',
        'Agile / Scrum',
      ],
    },
    {
      title: 'Languages',
      items: [
        'Burmese — native',
        'English — fluent / professional',
        'Chinese (Mandarin) — intermediate',
        'Japanese — intermediate',
      ],
      wide: true,
    },
  ],
} as const;

export type ProjectStatus = 'released' | 'live-demo' | 'in-progress' | 'academic';

export type ProjectItem = {
  name: string;
  tag: string;
  image?: string;
  imageAlt?: string;
  icon?: boolean | 'calendar' | 'recipe' | 'game' | 'people';
  problem: string;
  actions: string;
  outcomes: string;
  href?: string; // Public GitHub URL — leave empty if repo is private/unavailable
  demo?: string; // Live site URL (e.g. Vercel) — leave empty until deployed
  demoUnavailable?: 'mobile'; // Native app with no web demo (e.g. Android, Flutter)
  status?: ProjectStatus;
};

export const projects = {
  kicker: 'Projects',
  title: 'Selected work',
  groups: [
    {
      id: 'personal',
      title: 'Personal and freelance',
      blurb:
        'Product and client-facing work outside the NUS cohort. Stacks below match the public GitHub repositories.',
      items: [
        {
          name: 'Pixel Tech',
          tag: 'Spring Boot · Next.js (TypeScript) · Electronics commerce',
          image: '/images/pixel-tech.png',
          imageAlt: 'Pixel Tech electronics storefront with hero carousel, product catalogue, and Yangon delivery focus',
          problem:
            'Electronics retailers needed a modern catalogue-to-checkout flow for phones, laptops, and accessories with local delivery and smarter product recommendations.',
          actions:
            'Built Spring Boot APIs on Neon PostgreSQL with JWT auth and Stripe checkout, a Next.js TypeScript storefront with AI smart bundles, plus admin and iOS companion apps.',
          outcomes:
            'Public demo covers catalogue, cart, and commerce journeys for recruiter walkthrough.',
          href: 'https://github.com/tintwym/pixel-tech-backend',
          demo: 'https://pixel-tech-mm.vercel.app/',
          status: 'live-demo',
        },
        {
          name: 'SpiceRoute — Recipe AI Generator',
          tag: 'Flutter · Supabase · FastAPI · AI / LLM',
          image: '/images/spiceroute.png',
          imageAlt: 'SpiceRoute culinary studio with recipe grid, region filters, and AI features',
          problem:
            'Cooks needed multilingual recipes plus an AI creator and companion that did not lock them to a single LLM vendor.',
          actions:
            'Built a Flutter client (web and mobile) with Supabase for authentication and data, plus a FastAPI layer for AI recipe generation, streaming chat, and internationalisation.',
          outcomes:
            'Public demo includes catalogue, rate limits, and OpenAI-compatible provider support.',
          href: 'https://github.com/tintwym/spiceroute-flutter',
          demo: 'https://spiceroute-recipe.vercel.app/',
          status: 'live-demo',
        },
        {
          name: 'Novora — HRMS System',
          tag: 'Java · React (TypeScript) · HR / workflows',
          image: '/images/novora.png',
          imageAlt: 'Novora HRMS dashboard on desktop with component system and attendance widgets',
          problem:
            'HR teams needed a clearer digital layer for employee records, leave and attendance-style workflows, and day-to-day visibility.',
          actions:
            'Built Java services and a React (TypeScript) front end with modular API boundaries and maintainable UI state.',
          outcomes: 'HR workflow slice is live for review while features continue to expand.',
          href: 'https://github.com/tintwym/novora_backend',
          demo: 'https://novora-hrms.vercel.app/',
          status: 'in-progress',
        },
        {
          name: 'Home Mart',
          tag: 'Spring Boot · React (TypeScript) · Grocery / commerce',
          image: '/images/home-mart.png',
          imageAlt: 'Home Mart storefront mockup with hero catalogue and product category tiles',
          problem:
            'Small grocery operations needed better inventory visibility, fewer checkout errors, and clearer stock and sales movement than notebooks or spreadsheets could provide.',
          actions:
            'Built Spring Boot APIs and React (TypeScript) interfaces for catalogue, inventory-minded admin, and checkout-adjacent flows.',
          outcomes:
            'Public demo lets recruiters explore catalogue and operations flows.',
          href: 'https://github.com/tintwym/home_mart_backend',
          demo: 'https://home-mart-mm.vercel.app/',
          status: 'live-demo',
        },
        {
          name: 'Event Planner',
          tag: 'React · TypeScript · Vite · Express · Expo',
          image: '/images/event-planner.png',
          imageAlt: 'Meridian event planner shown across laptop, tablet, and phone',
          problem:
            'Villa and hotel hosts needed clearer planning for weddings, dinners, and activities, including costing, timelines, and proposal handoff.',
          actions:
            'Built a React and Vite planner with day timelines, conflict detection, PDF and ICS export, and an Expo companion. Express and Gemini assist with weather and mood boards.',
          outcomes:
            'End-to-end planner demo is public, including export and timeline flows.',
          href: 'https://github.com/tintwym/meridian_client',
          demo: 'https://meridian-atelier-club.vercel.app/',
          status: 'live-demo',
        },
      ] satisfies ProjectItem[],
    },
    {
      id: 'school',
      title: 'School / NUS cohort',
      blurb:
        'Collaborative academic delivery at NUS ISS—team repositories, API contracts, and full-stack features.',
      items: [
        {
          name: 'MovieVerse',
          tag: 'Spring Boot · Kotlin · Python · React',
          image: '/images/movieverse.png',
          imageAlt: 'MovieVerse discovery shown on laptop, tablet, and phone',
          problem:
            'A discovery experience spanning multiple services and languages needed consistent contracts and resilient integration.',
          actions:
            'Contributed Spring Boot services and coordinated with Kotlin and Python components and React clients.',
          outcomes: 'Gained polyglot integration practice with clearer cross-repository API alignment.',
          href: 'https://github.com/tintwym/movie_verse_backend',
          demo: '',
          status: 'academic',
        },
        {
          name: 'Memory Game',
          tag: 'Kotlin · Android · C# · Mobile',
          image: '/images/memory-game.png',
          imageAlt: 'Love Connect memory game on phone and tablet with pair-matching cards',
          problem:
            'The cohort needed a mobile memory game with backend support for scores and session data beyond a local-only prototype.',
          actions:
            'Built the Android (Kotlin) client and paired it with a C# backend for game state and related APIs.',
          outcomes:
            'Delivered a full mobile and API slice demonstrating client–server contracts in the cohort.',
          href: 'https://github.com/tintwym/memory_game_frontend',
          demo: '',
          demoUnavailable: 'mobile',
          status: 'academic',
        },
      ] satisfies ProjectItem[],
    },
  ],
} as const;

export const contact = {
  kicker: 'Contact',
  title: "Let's build something reliable",
  subtext:
    'For roles, collaborations, or technical questions, reach out by email or LinkedIn. I typically respond within one to two business days.',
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
