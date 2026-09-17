export const site = {
  name: 'Tint Wai Yan Min',
  knownAs: 'Andrew',
  title: 'Full-Stack Developer · APIs, React & systems',
  bestFit: 'Best fit: full-stack roles with Spring Boot + React (TypeScript).',
  location: 'Open to opportunities · Singapore',
  availability: 'Available for full-time roles',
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
    { value: 'Singapore', label: 'Open to opportunities' },
    { value: 'Spring · React · FastAPI', label: 'Recent stack focus' },
  ],
} as const;

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const;

export const mobileTabs = [
  { id: 'home', href: '#home', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Exp' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

export const about = {
  kicker: 'About',
  title: 'Professional summary',
  blocks: [
    {
      title: 'Who I am',
      body: 'I am a full-stack developer with over three years of experience building production web systems, including work at a Japan-facing product company. I also completed a software engineering internship at SSMC focused on Python ETL and cloud DevOps, and hold a Graduate Diploma in Systems Analysis from NUS. I translate business goals into maintainable services, integration contracts, and polished interfaces.',
    },
    {
      title: 'Career focus',
      body: 'As a full-stack developer, I work end to end—APIs and data on the server, React and TypeScript interfaces on the client, and mobile when the product needs it. I care about clean, maintainable code, clear production delivery, and handoffs the next developer can trust and extend.',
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
      body: 'Enterprise data integration (SSMC), e-commerce and grocery operations, HR workflows, hospitality event planning, and AI-assisted content products—using Spring Boot, FastAPI, Laravel, React, Vue, or Flutter depending on the product.',
    },
  ],
} as const;

export const experience = {
  kicker: 'Experience',
  title: 'Selected delivery experience',
  roles: [
    {
      title: 'Full-stack engineer — freelance and product projects',
      meta: 'Home Mart · Novora HRMS · Event Planner · SpiceRoute · freelance / remote',
      period: 'Sep 2025 – Present',
      bullets: [
        {
          label: 'Home Mart',
          text: 'Spring Boot and React (TypeScript) grocery and commerce system—inventory, admin, and checkout-adjacent flows for shop operations. Live demo available (still iterating) at home-mart-mm.vercel.app.',
        },
        {
          label: 'Novora HRMS',
          text: 'Java services and React (TypeScript) HR product for attendance, leave, and employee workflows, with modular API and UI boundaries. (In progress)',
        },
        {
          label: 'Event Planner',
          text: 'React and TypeScript (Vite) villa and hotel planner with Express and an Expo companion—timelines, conflict detection, PDF/ICS export, and proposal handoff. Live demo available (still iterating) at meridian-atelier-club.vercel.app.',
        },
        {
          label: 'SpiceRoute',
          text: 'Flutter app with Supabase for auth and data, FastAPI for AI recipe generation and streaming chat, plus internationalisation. Live demo available (still iterating) at spiceroute-recipe.vercel.app.',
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
          label: 'Focus',
          text: 'Systems analysis, software engineering, databases, web and Android development, and DevOps practices.',
        },
        {
          label: 'Shopping Cart',
          text: 'Team full-stack commerce slice—Spring Boot APIs (security and JWT) and a React storefront for catalogue, cart, and checkout UI.',
        },
        {
          label: 'MovieVerse',
          text: 'Spring Boot services coordinated with Kotlin and Python components and a React discovery UI across repositories.',
        },
        {
          label: 'Memory Game',
          text: 'Kotlin Android client with a C# backend for game and session APIs.',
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
    detail: 'Certificates and verification details are available on request or summarised on my CV.',
    list: [
      { name: 'Web Application Development', meta: 'Professional certificate' },
      { name: 'Android Application Development', meta: 'Professional certificate' },
      { name: 'Agile Software Delivery', meta: 'Professional certificate' },
      { name: 'Machine Learning', meta: 'Professional certificate' },
      { name: 'Amazon DevOps', meta: 'Professional certificate' },
    ],
  },
} as const;

export const skills = {
  kicker: 'Skills',
  title: 'Capability map',
  groups: [
    {
      title: 'Frontend',
      items: ['React', 'TypeScript', 'Vue.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Flutter'],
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
  href: string;
  demo?: string; // Live site URL (e.g. Vercel) — leave empty until deployed
  demoUnavailable?: 'mobile'; // Native app with no web demo (e.g. Android, Flutter)
  status?: ProjectStatus;
};

export const projects = {
  kicker: 'Projects',
  title: 'Selected work',
  featured: [
    {
      name: 'SpiceRoute',
      why: 'Flutter recipe app with Supabase, AI generation, and a live web demo.',
      href: 'https://github.com/tintwym/spiceroute-backend',
      tag: 'Flutter · Supabase · AI',
    },
    {
      name: 'Novora HRMS',
      why: 'Java and React TypeScript HR workflows with clear API and UI boundaries.',
      href: 'https://github.com/tintwym/novora_backend',
      tag: 'Java · React (TS)',
    },
    {
      name: 'Home Mart',
      why: 'Spring Boot commerce and inventory flows for real shop operations.',
      href: 'https://github.com/tintwym/home_mart_backend',
      tag: 'Spring Boot · React (TS)',
    },
  ],
  groups: [
    {
      id: 'personal',
      title: 'Personal and freelance',
      blurb:
        'Product and client-facing work outside the NUS cohort. Stacks below match the public GitHub repositories.',
      items: [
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
            'Live demo available with catalogue, rate limits, and OpenAI-compatible providers; still iterating on polish and features.',
          href: 'https://github.com/tintwym/spiceroute-backend',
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
          outcomes: 'Delivered a client-ready HR slice suitable for ongoing iteration across web workflows.',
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
            'Live demo available for recruiters to explore; product features are still being refined.',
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
            'Live demo available end to end; polishing and feature depth are still in progress.',
          href: 'https://github.com/tintwym/event-planner',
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
          name: 'Shopping Cart',
          tag: 'Java · Spring Boot · React · E-commerce',
          image: '/images/shopping-cart.png',
          imageAlt: 'Aura Fresh grocery app on phone with product grid and add-to-cart actions',
          problem:
            'Multi-user browse, cart, and checkout flows needed to avoid data conflicts and stay reliable under concurrent use.',
          actions:
            'Implemented Spring Boot APIs with careful persistence and error handling, and a React client for catalogue and cart journeys (JWT and security in the team stack).',
          outcomes:
            'Achieved stable concurrent cart and catalogue behaviour in cohort testing, with clearer service boundaries.',
          href: 'https://github.com/tintwym/shopping-cart-backend',
          demo: 'https://aura-fresh-market.vercel.app/',
          status: 'academic',
        },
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
          demo: 'https://movie-verse-nus-iss.vercel.app/',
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
