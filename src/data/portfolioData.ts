export interface ExperienceItem {
  role: string;
  org: string;
  periodAndSummary: string;
}

export interface SkillGroup {
  label: string;
  items: string;
}

export interface ContactLink {
  id: 'github' | 'linkedin' | 'email' | 'phone' | 'location';
  label: string;
  href?: string;
  copyValue?: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string; // '01' .. '05'
  pillarNumber: string; // '1' .. '5'
  title: string; // Uppercase display title
  subtitle: string; // Short 2-line caption under pillar
  bgColor: string;
  accentTextColor: string;
  numberAlign: 'top' | 'bottom';
  tag: string;
  overview: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface HackathonHighlight {
  badge: string;
  title: string;
  event: string;
  detail: string;
}

export interface ResumeProjectEntry {
  name: string;
  subtitle: string;
  tech: string;
  liveUrl?: string;
  bullets: string[];
}

export interface ResumeExperienceEntry {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const RESUME_CONTACT_LINE =
  'Ambala, India | +91 7988414813 | ktkrrish1805@gmail.com | iamkrrish.vercel.app | github.com/krrishyaa | linkedin.com/in/krrishyaa';

export const RESUME_TAGLINE = 'Software Engineer — Backend, Full-Stack & Distributed Systems';

export const RESUME_SUMMARY =
  'Computer Science engineering student and backend-focused full-stack developer with internship experience building Python/Django automation workflows, REST APIs, and LLM-powered retrieval systems. Proven record shipping production-grade FastAPI, Django, and React/TypeScript applications featuring PostgreSQL transactional integrity, JWT/Row-Level Security, and automated test suites.';

export const EDUCATION_INFO = {
  institution: 'State Institute of Engineering & Technology, Nilokheri',
  degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
  period: 'Aug 2023 – May 2027 (Expected)',
};

export const BIO_TEXT =
  "Computer Science engineering student at SIET Nilokheri and backend-focused full-stack developer. I ship FastAPI, Django, and React/TypeScript applications featuring PostgreSQL transactional integrity, JWT/Row-Level Security, LLM-powered retrieval systems, and automated test suites.";

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'AI/ML Intern',
    org: 'UptoSkills',
    periodAndSummary: 'Jul 2026 – Oct 2026: HR automation workflows & LMS AI chatbot.',
  },
  {
    role: 'AI Trainee',
    org: 'Samsung Innovation Campus',
    periodAndSummary: 'Oct 2025 – Mar 2026: Applied AI & ML engineering.',
  },
  {
    role: 'Full-Stack & Backend Builder',
    org: '',
    periodAndSummary: 'Ongoing: Systems, APIs & AI apps.',
  },
];

export const RESUME_EXPERIENCE: ResumeExperienceEntry[] = [
  {
    role: 'AI/ML Intern',
    org: 'UptoSkills (Remote)',
    period: 'Jul 2026 – Oct 2026',
    bullets: [
      'Engineered automated document-generation workflows for an HR management portal, dynamically mapping candidate records into customized offer letters and completion certificates.',
      'Built and maintained backend routing and REST API integrations for an Integrated Learning Management System (ILMS).',
      'Prototyped an internal LLM-powered documentation chatbot to accelerate technical information retrieval across engineering teams.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Languages', items: 'Python, C++, JavaScript, SQL' },
  { label: 'Frameworks', items: 'Django, FastAPI, Flask' },
  { label: 'Databases', items: 'PostgreSQL, SQLite, Supabase' },
  { label: 'Tools', items: 'Git, GitHub, Postman, Linux' },
  {
    label: 'Engineering',
    items: 'Backend, Full-Stack, APIs, DB Design, AI & Automation',
  },
];

export const RESUME_SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    items: 'Python, C++, TypeScript, JavaScript, SQL, HTML5, CSS3',
  },
  {
    label: 'Backend & Frontend',
    items:
      'FastAPI, Django, Flask, React, Tailwind CSS, TanStack Query, SQLAlchemy, Pydantic, Alembic, REST APIs',
  },
  {
    label: 'Databases & Auth',
    items:
      'PostgreSQL, SQLite, Supabase (Auth, RLS), Relational Schema Design, Transactional Locking',
  },
  {
    label: 'Security, AI & Tooling',
    items:
      'Nmap, Fernet Encryption, HMAC-SHA256, OAuth/JWT, Static Analysis (AST), Gemini API, Groq LLM, Pytest, Vitest, Playwright, Ruff, Git, Postman, Linux CLI',
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'github',
    label: 'github.com/krrishyaa',
    href: 'https://github.com/krrishyaa/',
  },
  {
    id: 'linkedin',
    label: 'linkedin.com/in/krrishyaa',
    href: 'https://www.linkedin.com/in/krrishyaa',
  },
  {
    id: 'email',
    label: 'ktkrrish1805@gmail.com',
    href: 'mailto:ktkrrish1805@gmail.com',
    copyValue: 'ktkrrish1805@gmail.com',
  },
  {
    id: 'phone',
    label: '+91 7988414813',
    href: 'tel:+917988414813',
  },
  {
    id: 'location',
    label: 'India',
  },
];

export const RESUME_PROJECTS: ResumeProjectEntry[] = [
  {
    name: 'DevSphere',
    subtitle: 'Private Developer Command Center',
    tech: 'Python, FastAPI, React, TypeScript, PostgreSQL, Supabase, Gemini',
    liveUrl: 'https://devsphere-delta-roan.vercel.app/login',
    bullets: [
      'Architected an owner-scoped full-stack workspace using FastAPI, SQLAlchemy 2, Alembic, and PostgreSQL, authenticating Supabase JWTs via JWKS verification and enforcing database-level Row-Level Security (RLS) with composite ownership constraints.',
      'Implemented a read-only GitHub App integration and HMAC-SHA256 webhook pipeline with 1 MB payload bounds, idempotent delivery deduplication, and Fernet-encrypted OAuth installation token storage.',
      'Integrated a Gemini AI assistant with bounded project context and schema-validated task proposals (zero direct DB writes), alongside CSV/JSON/Markdown exports hardened against formula injection.',
      'Built a typed React, Vite, TanStack Query, and Zod frontend verified across 43 Pytest backend tests, Ruff static checks, 17 Vitest unit tests, and Playwright end-to-end browser flows.',
    ],
  },
  {
    name: 'NetGuard',
    subtitle: 'Local Network Security & Vulnerability Scanner',
    tech: 'Python, Django, Nmap, Fernet, Groq LLM, SQLite/PostgreSQL',
    liveUrl: 'https://netguard-woad.vercel.app/',
    bullets: [
      'Engineered a local network auditing platform using Nmap ARP/ping discovery, MAC vendor OUI lookup, and targeted TCP port scanning across 17 critical services (SMB, RDP, SSH, Telnet, MySQL, Redis, MongoDB) with OS inference and risk scoring.',
      'Hardened telemetry persistence using Fernet symmetric encryption for scan logs at rest, PBKDF2 credential hashing, CSRF protection, and strict private/loopback IP validation to prevent public-network misuse.',
      'Automated cross-platform firewall remediation script generation (Windows netsh advfirewall batch scripts and Linux ufw rules) and integrated a Groq LLM assistant for guided security Q&A.',
    ],
  },
  {
    name: 'SeatFlow',
    subtitle: 'Concurrent Venue & Seat Reservation Engine',
    tech: 'Python, Django, PostgreSQL, SQL, JavaScript, REST APIs',
    liveUrl: 'https://seatflow-beryl.vercel.app',
    bullets: [
      'Designed an atomic seat-locking reservation workflow backed by PostgreSQL relational database locks and timed seat holds to prevent race conditions and double-allocation during peak concurrent bookings.',
      'Built an interactive multi-zone venue floor-map grid synchronized across desktop and mobile viewports for intuitive seat selection and live availability updates.',
      'Implemented RESTful ticket confirmation and booking-history endpoints backed by normalized relational schemas and atomic state transitions.',
    ],
  },
];

export const RESUME_HACKATHONS_AND_CERTS: { label: string; detail: string }[] = [
  {
    label: '7th Place Overall – 36-Hour Hackathon (Shivalik College)',
    detail: 'Delivered and pitched a working software prototype in a 36-hour coding sprint.',
  },
  {
    label: 'Finalist – HackRust 1.0 (DCRUST)',
    detail:
      'Led Team SIETians to qualify for the national offline round through iterative timed engineering sprints.',
  },
  {
    label: 'Hackathon Builds – Zuup & ISRO / Hack2Skill',
    detail:
      'Architected CivicOS (multi-agent smart-city emergency routing AI using traffic, weather, and hospital data) at Far Away Hackathon (Zuup) and a lunar ice-detection AI prototype at Bharatiya Antariksh Hackathon (ISRO).',
  },
  {
    label: 'Certifications & Events',
    detail:
      'Artificial Intelligence & Machine Learning Internship – UptoSkills (Jul–Oct 2026); Artificial Intelligence – Samsung Innovation Campus (Oct 2025–Mar 2026); Competitor at QuantCraft (Galgotias University) & Codorra 2026.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devsphere',
    indexLabel: '01',
    pillarNumber: '1',
    title: 'DEVSPHERE',
    subtitle: 'Private developer command center',
    bgColor: '#2E63EB',
    accentTextColor: '#FFFFFF',
    numberAlign: 'top',
    tag: 'FastAPI • Supabase RLS • Gemini',
    overview:
      'An owner-scoped private developer command center built with FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, Supabase JWKS/RLS, read-only GitHub App webhooks, and a Gemini AI assistant.',
    problem:
      'Engineering workspaces often lack strict database-level tenant isolation, verifiable webhook ingestion, and AI task proposals that stay strictly schema-validated without touching the database directly.',
    solution:
      'Architected an owner-scoped workspace authenticating Supabase JWTs via JWKS and enforcing PostgreSQL Row-Level Security (RLS), an HMAC-SHA256 GitHub App webhook pipeline with Fernet-encrypted OAuth tokens, and a React/TypeScript frontend with injection-hardened exports.',
    highlights: [
      'FastAPI, SQLAlchemy 2, Alembic & PostgreSQL with Supabase JWKS verification and composite RLS',
      'Read-only GitHub App + HMAC-SHA256 webhooks (1 MB bounds, deduplication, Fernet token encryption)',
      'Gemini AI assistant with bounded context & schema-validated task proposals (zero direct DB writes)',
      'React, Vite, TanStack Query & Zod verified by 43 Pytest, Ruff, 17 Vitest & Playwright E2E tests',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Gemini'],
    githubUrl: 'https://github.com/krrishyaa/',
    liveUrl: 'https://devsphere-delta-roan.vercel.app/login',
  },
  {
    id: 'seatflow',
    indexLabel: '02',
    pillarNumber: '2',
    title: 'SEATFLOW',
    subtitle: 'Concurrent seat reservation engine',
    bgColor: '#DFD3C3',
    accentTextColor: '#141414',
    numberAlign: 'bottom',
    tag: 'Django • PostgreSQL • Concurrency',
    overview:
      'A concurrent venue and seat reservation engine built with Python, Django, and PostgreSQL to handle peak bookings cleanly without race conditions or double-allocation.',
    problem:
      'High-traffic event and venue bookings frequently suffer from race conditions, stale seat states, and confusing mobile seat-map layouts.',
    solution:
      'Designed an atomic seat-locking reservation workflow backed by PostgreSQL relational database locks, timed seat holds, normalized schemas, and an interactive multi-zone venue floor-map synchronized across desktop and mobile.',
    highlights: [
      'Atomic seat-locking workflow backed by PostgreSQL relational locks and timed seat holds',
      'Interactive multi-zone venue floor-map grid synchronized across desktop & mobile viewports',
      'RESTful ticket confirmation & booking-history endpoints with atomic state transitions',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'SQL', 'JavaScript', 'REST APIs'],
    githubUrl: 'https://github.com/krrishyaa/',
    liveUrl: 'https://seatflow-beryl.vercel.app',
  },
  {
    id: 'netguard',
    indexLabel: '03',
    pillarNumber: '3',
    title: 'NETGUARD',
    subtitle: 'Local network security scanner',
    bgColor: '#A5BC8D',
    accentTextColor: '#141414',
    numberAlign: 'top',
    tag: 'Security • Django • Nmap • Groq',
    overview:
      'A local network security auditing and vulnerability scanning platform built with Python, Django, Nmap, Fernet encryption, and a Groq LLM assistant.',
    problem:
      'Auditing local networks for exposed services, OS fingerprints, and weak configurations while securing scan telemetry at rest and generating safe firewall fixes is tedious and error-prone.',
    solution:
      'Built Nmap ARP/ping discovery, MAC vendor OUI lookup, and targeted TCP port scanning across 17 critical services with risk scoring, Fernet-encrypted scan logs, PBKDF2 hashing, strict private/loopback IP validation, and automated Windows/Linux firewall remediation scripts.',
    highlights: [
      'Nmap ARP/ping discovery, MAC OUI lookup & 17-service TCP scan (SMB, RDP, SSH, MySQL, Redis, MongoDB)',
      'Fernet encryption for logs at rest, PBKDF2 hashing, CSRF protection & private/loopback IP validation',
      'Automated Windows netsh advfirewall & Linux ufw remediation scripts + Groq LLM security Q&A',
    ],
    stack: ['Python', 'Django', 'Nmap', 'Fernet', 'Groq LLM', 'SQLite/PostgreSQL'],
    githubUrl: 'https://github.com/krrishyaa/',
    liveUrl: 'https://netguard-woad.vercel.app/',
  },
  {
    id: 'civicos',
    indexLabel: '04',
    pillarNumber: '4',
    title: 'CIVICOS',
    subtitle: 'Multi-agent smart city AI',
    bgColor: '#EA4E45',
    accentTextColor: '#FFFFFF',
    numberAlign: 'bottom',
    tag: 'Multi-Agent AI • Zuup Hackathon',
    overview:
      'Architected during the Far Away Hackathon (Zuup), CivicOS is a multi-agent smart-city emergency routing AI prototype using traffic, weather, and hospital data.',
    problem:
      'Emergency dispatchers often cross-reference fragmented traffic congestion, weather hazards, and hospital capacity manually under critical time pressure.',
    solution:
      'Coordinated specialized AI agents ingesting traffic, weather conditions, and hospital data feeds to compute optimal emergency dispatch routes.',
    highlights: [
      'Multi-agent orchestration across Traffic, Weather & Hospital data feeds',
      'Dynamic emergency route calculation visualized on an interactive city map',
      'Built & pitched end-to-end at Far Away Hackathon (Zuup)',
    ],
    stack: ['Python', 'FastAPI', 'LLMs / AI Agents', 'APIs'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
  {
    id: 'moonknight',
    indexLabel: '05',
    pillarNumber: '5',
    title: 'MOONKNIGHT',
    subtitle: 'Lunar ice detection AI • ISRO',
    bgColor: '#869BE8',
    accentTextColor: '#FFFFFF',
    numberAlign: 'top',
    tag: 'ISRO Hackathon • Lunar Ice Detection',
    overview:
      'Built for the Bharatiya Antariksh Hackathon (ISRO / Hack2Skill), MoonKnight is a lunar ice-detection AI prototype designed to identify candidate water-ice zones on the Moon.',
    problem:
      'Pinpointing potential lunar water-ice deposits in permanently shadowed regions and assessing safe mission zones requires analyzing multi-parameter lunar surface telemetry.',
    solution:
      'Engineered an AI-driven lunar ice-detection prototype for the ISRO Bharatiya Antariksh Hackathon to highlight candidate ice-bearing regions and mission surface telemetry.',
    highlights: [
      'Lunar water-ice detection AI prototype built for Bharatiya Antariksh Hackathon (ISRO)',
      'Surfaces candidate lunar ice-deposit zones from orbital & surface indicators',
      'Dark-mode mission telemetry interface built for rapid hackathon evaluation',
    ],
    stack: ['Python', 'AI / ML', 'Lunar Ice Detection', 'ISRO Hackathon', 'Hack2Skill'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
];

export const HACKATHON_HIGHLIGHTS: HackathonHighlight[] = [
  {
    badge: '7th Place Overall',
    title: '36-Hour Hackathon',
    event: 'Shivalik College',
    detail: 'Delivered and pitched a working software prototype in a 36-hour coding sprint.',
  },
  {
    badge: 'Team Lead • Finalist',
    title: 'HackRust 1.0',
    event: 'DCRUST (Team SIETians)',
    detail:
      'Led Team SIETians to qualify for the national offline round through iterative timed engineering sprints.',
  },
  {
    badge: 'ISRO / Hack2Skill',
    title: 'Bharatiya Antariksh Hackathon',
    event: 'MoonKnight • Lunar Ice AI',
    detail: 'Architected MoonKnight, a lunar ice-detection AI prototype for ISRO Bharatiya Antariksh Hackathon.',
  },
  {
    badge: 'Zuup Hackathon',
    title: 'Far Away Hackathon',
    event: 'CivicOS • Multi-Agent AI',
    detail:
      'Architected CivicOS, a multi-agent smart-city emergency routing AI using traffic, weather & hospital data.',
  },
];
