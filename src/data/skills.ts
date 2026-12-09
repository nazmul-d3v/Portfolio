export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'indigo' | 'blue' | 'emerald' | 'violet';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'SSR, state & interactive UI',
    accent: 'indigo',
    items: [
      'React',
      'Next.js 14 (SSR)',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Redux',
      'Framer Motion',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Security',
    subtitle: 'APIs, auth & hardening',
    accent: 'blue',
    items: [
      'Node.js',
      'Express.js',
      'ASP.NET Core 8',
      'FastAPI',
      'REST APIs',
      'JWT & RBAC',
      'Google OAuth',
      'Helmet & Rate Limit',
    ],
  },
  {
    id: 'database',
    title: 'Databases & DevOps',
    subtitle: 'Data stores, containers & infra',
    accent: 'emerald',
    items: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Docker & Compose',
      'Linux (Ubuntu/Debian)',
      'Nginx',
      'Git & GitHub',
      'CI/CD & AWS Basics',
    ],
  },
  {
    id: 'tools-core',
    title: 'Languages, Tools & CS',
    subtitle: 'Integrations & CS fundamentals',
    accent: 'violet',
    items: [
      'C / C++ / C#',
      'Python / PHP / SQL',
      'Stripe API',
      'Cloudinary & PDFKit',
      'Figma & Postman',
      'DSA & System Design',
      'Socket.IO',
      'Generative & Agentic AI',
    ],
  },
];

export const MARQUEE_TECH: string[] = [
  'React',
  'Next.js 14',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'ASP.NET Core 8',
  'FastAPI',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Docker',
  'JWT & OAuth',
  'Stripe API',
  'Cloudinary',
  'Linux & Nginx',
  'C++ & C#',
  'Vercel',
];
