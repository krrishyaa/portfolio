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
  id: 'github' | 'linkedin' | 'email' | 'location';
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
}

export interface HackathonHighlight {
  badge: string;
  title: string;
  event: string;
  detail: string;
}

export const BIO_TEXT =
  "I'm a Computer Science student and full-stack developer building backend systems and AI-powered applications. I don't just write code—I like turning ideas from scratch into working software that solves real problems.";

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
    id: 'location',
    label: 'India',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'devsphere',
    indexLabel: '01',
    pillarNumber: '1',
    title: 'DEVSPHERE',
    subtitle: 'Developer workspace & collab hub',
    bgColor: '#2E63EB',
    accentTextColor: '#FFFFFF',
    numberAlign: 'top',
    tag: 'Full-Stack Collaboration',
    overview:
      'A unified developer workspace combining live project rooms, task pipelines, branch tracking, and shared technical notes into one fast dashboard.',
    problem:
      'Small engineering teams and hackathon squads constantly lose context bouncing between chat threads, repo diffs, and scattered docs.',
    solution:
      'Built a modular workspace hub with role-based rooms, real-time status sync, API-driven repo activity feeds, and clean keyboard-first navigation.',
    highlights: [
      'Real-time collaborative project rooms & live task activity streams',
      'Structured REST APIs with PostgreSQL persistence & clean role checks',
      'Modular card layout engineered for fast sprint triage & handoffs',
    ],
    stack: ['Python', 'FastAPI', 'JavaScript', 'PostgreSQL', 'REST APIs'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
  {
    id: 'seatflow',
    indexLabel: '02',
    pillarNumber: '2',
    title: 'SEATFLOW',
    subtitle: 'Smart seat & venue booking',
    bgColor: '#DFD3C3',
    accentTextColor: '#141414',
    numberAlign: 'bottom',
    tag: 'Backend & Concurrency',
    overview:
      'An interactive seat selection and venue reservation engine designed to handle concurrent bookings cleanly without double-allocation.',
    problem:
      'High-traffic event and campus venue bookings frequently suffer from race conditions, stale seat states, and confusing mobile grids.',
    solution:
      'Designed an atomic reservation workflow backed by relational database locks, timed seat holds, and a responsive interactive floor-map interface.',
    highlights: [
      'Transactional seat-locking prevents race conditions during peak booking',
      'Interactive multi-zone venue floor grid synchronized across desktop & mobile',
      'Instant ticket confirmation flow with clean booking history endpoints',
    ],
    stack: ['Django', 'PostgreSQL', 'SQL', 'JavaScript', 'Database Design'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
  {
    id: 'netguard',
    indexLabel: '03',
    pillarNumber: '3',
    title: 'NETGUARD',
    subtitle: 'Network security & traffic monitor',
    bgColor: '#A5BC8D',
    accentTextColor: '#141414',
    numberAlign: 'top',
    tag: 'Systems & Telemetry',
    overview:
      'A dark-mode network telemetry and anomaly monitoring console that surfaces traffic spikes, suspicious endpoints, and system health at a glance.',
    problem:
      'Raw network logs and packet streams are hard to interpret quickly when diagnosing latency spikes or unauthorized access attempts.',
    solution:
      'Created a streamlined monitoring backend with rolling metric aggregation, threshold-based anomaly alerts, and a high-contrast security dashboard.',
    highlights: [
      'Live traffic throughput & latency telemetry visualization',
      'Automated rule evaluation for burst anomalies & flagged IP patterns',
      'Lightweight Python API collector built for Linux environments',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Linux', 'Systems Monitoring'],
    githubUrl: 'https://github.com/krrishyaa/',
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
      'Architected during the Far Away Hackathon (Zuup), CivicOS is a multi-agent AI prototype optimizing smart city logistics and emergency response routing.',
    problem:
      'Emergency dispatchers often manually cross-reference fragmented traffic congestion, weather hazards, and hospital bed availability under critical time pressure.',
    solution:
      'Coordinated specialized AI agents ingesting live traffic, weather conditions, and hospital vacancy feeds to compute optimal emergency dispatch routes in seconds.',
    highlights: [
      'Multi-agent orchestration across Traffic, Weather & Hospital Vacancy nodes',
      'Dynamic emergency route recalculation visualized on an interactive city map',
      'Built & pitched end-to-end under rapid hackathon sprint constraints',
    ],
    stack: ['Python', 'FastAPI', 'LLMs / AI Agents', 'Supabase', 'APIs'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
  {
    id: 'moonknight',
    indexLabel: '05',
    pillarNumber: '5',
    title: 'MOONKNIGHT',
    subtitle: 'Dark-mode AI intelligence assistant',
    bgColor: '#869BE8',
    accentTextColor: '#FFFFFF',
    numberAlign: 'top',
    tag: 'AI Automation & Assistant',
    overview:
      'A sleek dark-mode AI intelligence assistant built for fast context retrieval, structured reasoning, and developer workflow automation.',
    problem:
      'Generic chat wrappers lack structured tool execution, persistent context, and focused dark-mode ergonomics for technical workflows.',
    solution:
      'Engineered an intent-aware assistant pipeline with context retrieval, modular task prompts, and responsive mobile-first telemetry cards.',
    highlights: [
      'Structured prompt routing with retrieval-augmented technical context',
      'Clean dark-mode mobile & web telemetry interface',
      'Extensible Python backend ready for custom workflow automation hooks',
    ],
    stack: ['Python', 'FastAPI', 'AI Integration', 'Automation', 'Supabase'],
    githubUrl: 'https://github.com/krrishyaa/',
  },
];

export const HACKATHON_HIGHLIGHTS: HackathonHighlight[] = [
  {
    badge: '7th Place Overall',
    title: '36-Hour Coding Sprint',
    event: 'Shivalik College',
    detail: 'Top-10 finish building & pitching a functional prototype across 36 continuous hours.',
  },
  {
    badge: 'Team Lead • Finalist',
    title: 'HackRust 1.0 Offline Phase',
    event: 'DCRUST (Team SIETians)',
    detail: 'Led Team SIETians to qualify for the national offline round with iterative builds.',
  },
  {
    badge: 'AI Prototype',
    title: 'Bharatiya Antariksh Hackathon',
    event: 'ISRO / Hack2Skill',
    detail: 'Engineered an AI predictive prototype for lunar ice detection & safe landing zones.',
  },
  {
    badge: 'Multi-Agent AI',
    title: 'Far Away Hackathon — CivicOS',
    event: 'Zuup',
    detail: 'Architected multi-agent emergency routing combining traffic, weather & hospital data.',
  },
];
