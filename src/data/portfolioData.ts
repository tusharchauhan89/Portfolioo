export type ProjectCategory = 'All' | 'Backend & APIs' | 'Security' | 'Full-Stack & AI';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>[];
  featured?: boolean;
  summary: string;
  highlights: string[];
  architectureNote: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: string;
}

export interface SkillGroup {
  title: string;
  icon: 'server' | 'database' | 'shield' | 'sparkles' | 'layers';
  items: string[];
}

export const PROFILE = {
  name: 'Tushar Chauhan',
  handle: 'tusharchauhan89',
  role: 'Python Backend & Security-Focused Developer',
  headline: 'Building resilient APIs, isolated multi-user backends, and secure full-stack systems.',
  summary:
    'B.Tech Computer Science graduate (CGPA 8.31/10) specializing in Python backend engineering. Experienced in designing production-ready REST APIs with FastAPI and Flask, implementing Supabase Auth with Row Level Security, integrating payment gateways and Gemini AI, and shipping full-stack apps on Render and Vercel.',
  location: 'Solan, Himachal Pradesh, India',
  availability: 'Open to Backend / Python Developer Roles',
  email: 'tusharchauhan9625@gmail.com',
  phone: '+91-7018888714',
  github: 'https://github.com/tusharchauhan89',
  linkedin: 'https://www.linkedin.com/in/tushar-chauhan-54b0ab296',
  avatarUrl: 'https://avatars.githubusercontent.com/u/145180625?v=4',
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Native' },
  ],
  strengths: [
    'REST API Design',
    'Debugging Concurrent Systems',
    'Secure Coding Practices',
    'Modular Architecture',
    'Technical Documentation',
  ],
  interests: [
    'Backend Systems',
    'Application Security',
    'AI-Powered Features',
    'Clean & Scalable Architecture',
  ],
} as const;

export const METRICS = [
  { label: 'Core Specialization', value: 'FastAPI · Flask', detail: 'Async Python REST APIs' },
  { label: 'Security Training', value: 'C-DAC Noida', detail: 'Ethical Hacking & Pentesting' },
  { label: 'B.Tech CSE (HPU)', value: '8.31 / 10', detail: 'UIT Shimla · 2022–2026' },
  { label: 'Public Codebase', value: '11+ Repos', detail: 'Deployed on Render & Vercel' },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Languages',
    icon: 'server',
    items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'Async Concurrency'],
  },
  {
    title: 'Databases & ORM',
    icon: 'database',
    items: ['PostgreSQL', 'SQLite', 'SQLAlchemy', 'Supabase Auth', 'Row Level Security (RLS)'],
  },
  {
    title: 'Auth & App Security',
    icon: 'shield',
    items: ['JWT Auth Flows', 'CSRF Protection', 'Password Hashing', 'HTTPS', 'OWASP Principles'],
  },
  {
    title: 'APIs & AI Integration',
    icon: 'sparkles',
    items: ['Gemini AI', 'PayPal Gateway', 'External Music APIs', 'Web Speech API'],
  },
  {
    title: 'Frontend & Deployment',
    icon: 'layers',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'Git & GitHub', 'Render & Vercel'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Intern — Ethical Hacking & Penetration Testing',
    organization: 'C-DAC Noida (Cyber Gyan Project)',
    period: 'Jan 2025 – Mar 2025',
    location: 'India',
    type: 'Internship',
    bullets: [
      'Developed a secure e-commerce backend using Flask and SQLite with a strong focus on data protection and safe payment handling.',
      'Integrated PayPal payment gateway alongside HTTPS enforcement, CSRF protection, and secure password hashing.',
      'Designed a responsive, user-friendly interface and thoroughly tested application workflows for security and reliability.',
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    institution: 'University Institute of Technology, Shimla (HPU)',
    period: '2022 – 2026 (Completed)',
    score: 'CGPA: 8.31 / 10',
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nova-music',
    title: 'Nova Music',
    subtitle: 'AI-Powered Music Streaming Platform',
    category: ['Backend & APIs', 'Full-Stack & AI', 'Security'],
    featured: true,
    status: 'Deployed on Render & Vercel',
    summary:
      'Full-stack music streaming platform backed by an async FastAPI architecture, Supabase multi-user Row Level Security, Gemini AI recommendations, and bilingual voice controls.',
    highlights: [
      'Designed clean FastAPI REST endpoints for search, playlists, liked songs, playback queues, album/artist views, and listening history.',
      'Integrated Supabase Auth and Row Level Security (RLS) for strict multi-user data isolation and access control.',
      'Built async playback queue management, resolved race conditions across concurrent sessions, and stabilized third-party API search ranking.',
      'Connected Gemini AI for mood-based recommendations and natural-language actions, plus Hindi + English voice controls via Web Speech API.',
    ],
    architectureNote:
      'Async FastAPI service on Render paired with PostgreSQL + Supabase RLS policies so every user query is enforced at the database layer before reaching the React client.',
    stack: ['FastAPI', 'React', 'TypeScript', 'Supabase (Auth + RLS)', 'PostgreSQL', 'Gemini AI', 'Web Speech API'],
    githubUrl: 'https://github.com/tusharchauhan89/Nova',
    liveUrl: 'https://wave-gamma-two.vercel.app',
  },
  {
    id: 'skilljob-match',
    title: 'SkillJob Match',
    subtitle: 'Skill-to-Role Job Matching Platform',
    category: ['Backend & APIs', 'Full-Stack & AI'],
    featured: true,
    status: 'Full-Stack Architecture',
    summary:
      'Full-stack job matching platform connecting candidate skill profiles with relevant openings through a modular FastAPI backend and optimized SQLite data layer.',
    highlights: [
      'Built a custom FastAPI REST API for job listings, skill-matching algorithms, and user interactions.',
      'Structured the SQLite schema and data access layer for clean maintainability and fast query execution.',
      'Created a responsive React frontend with seamless multi-criteria skill and role filtering.',
    ],
    architectureNote:
      'Clean separation between FastAPI router endpoints, skill-matching service logic, and parameterized SQLite queries for predictable response times.',
    stack: ['FastAPI', 'Python', 'React', 'SQLite', 'REST API'],
    githubUrl: 'https://github.com/tusharchauhan89',
  },
  {
    id: 'secure-commerce',
    title: 'SecureCommerce',
    subtitle: 'Hardened Flask E-Commerce Backend',
    category: ['Security', 'Backend & APIs'],
    featured: true,
    status: 'C-DAC Cyber Gyan Project',
    summary:
      'Security-first e-commerce web application engineered during the C-DAC Noida Ethical Hacking & Penetration Testing internship with verified payment and auth defenses.',
    highlights: [
      'Implemented Flask + SQLite backend with hashed credentials, CSRF token validation, and HTTPS transport security.',
      'Integrated PayPal payment gateway with server-side transaction verification and tamper-resistant checkout flows.',
      'Tested endpoints against common web vulnerabilities (OWASP Top 10) to validate input sanitization and session safety.',
    ],
    architectureNote:
      'Defense-in-depth Flask architecture combining CSRF middleware, salted password hashing, parameterized SQLite operations, and PayPal verification.',
    stack: ['Flask', 'Python', 'SQLite', 'PayPal API', 'CSRF Protection', 'HTTPS'],
    githubUrl: 'https://github.com/tusharchauhan89/Secure_Ecommerce',
  },
  {
    id: 'campuscore',
    title: 'CampusCore (CMS Portal)',
    subtitle: 'Role-Based College Management System',
    category: ['Full-Stack & AI', 'Backend & APIs'],
    status: 'Full-Stack Monorepo',
    summary:
      'End-to-end College Management System featuring multi-role authentication (Student, Faculty, Admin), SQLAlchemy ORM persistence, and interactive Swagger API documentation.',
    highlights: [
      'Architected FastAPI backend with SQLAlchemy + Passlib password hashing and Pydantic email validation.',
      'Built a React + TypeScript + Tailwind frontend wired with CORS-enabled REST endpoints.',
      'Supported distinct permission flows for Student, Faculty, and Admin portals with auto-generated OpenAPI docs.',
    ],
    architectureNote:
      'Decoupled FastAPI backend (`uvicorn` + SQLAlchemy) and React/Vite TypeScript SPA with role-aware routes.',
    stack: ['FastAPI', 'SQLAlchemy', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL / SQLite'],
    githubUrl: 'https://github.com/tusharchauhan89/campuscore',
  },
  {
    id: 'ai-system-monitor',
    title: 'AI System Monitor',
    subtitle: 'Real-Time Performance & Diagnostics Tool',
    category: ['Full-Stack & AI', 'Backend & APIs'],
    status: 'Open Source Utility',
    summary:
      'Python system monitoring utility that tracks CPU load, memory consumption, and real-time operational telemetry paired with AI-driven diagnostic insights.',
    highlights: [
      'Captures continuous host resource metrics (CPU, RAM, runtime telemetry) in real time.',
      'Surfaces anomaly patterns and actionable AI-generated performance summaries.',
    ],
    architectureNote:
      'Lightweight Python telemetry collector coupled with structured analytics pipelines for low-overhead system inspection.',
    stack: ['Python', 'System Telemetry', 'AI Analytics'],
    githubUrl: 'https://github.com/tusharchauhan89/ai-system-monitor',
  },
  {
    id: 'finance-cli',
    title: 'Personal Finance CLI',
    subtitle: 'SQLite-Backed Expense & Budget Engine',
    category: ['Backend & APIs'],
    status: 'Python CLI Tool',
    summary:
      'Command-line personal finance management application powered by Python and SQLite for fast, reliable local expense tracking and reporting.',
    highlights: [
      'Implemented persistent SQLite ledger storage for income, expenses, and category summaries.',
      'Designed clean modular CLI commands with input validation and structured reporting.',
    ],
    architectureNote:
      'Zero-dependency Python + SQLite relational schema engineered for deterministic local financial tracking.',
    stack: ['Python', 'SQLite', 'CLI Architecture'],
    githubUrl: 'https://github.com/tusharchauhan89/Finance_management_app',
  },
];
