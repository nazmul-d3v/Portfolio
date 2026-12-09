export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  key: 'github' | 'linkedin' | 'x';
}

export interface ProfileStat {
  label: string;
  value: string;
  sublabel: string;
}

export const PROFILE = {
  name: 'Md. Nazmul Islam',
  username: 'nazmul-d3v',
  role: 'Full Stack Engineer · Computer Science & Engineering Student',
  shortRole: 'Full Stack Engineer',
  education: 'B.Sc. in Computer Science & Engineering, IUBAT (2023–2027)',
  universityShort: 'CSE @ IUBAT',
  location: 'Dhaka Cantonment, Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  timezoneLabel: 'GMT+6',
  availability: 'Seeking Frontend & Full-Stack Roles',
  email: 'hello.nazzmul@gmail.com',
  phone: '+8801982-470982',
  responseBadge: 'Typically responds within 24 hours',
  bio: 'Full Stack Engineer and CSE student specialising in React/Next.js frontends with server-side rendering, backed by Node.js, Express.js, ASP.NET Core 8, MongoDB, and MySQL—currently advancing expertise in DevOps, CI/CD, and AWS.',
  philosophy:
    'I approach software engineering from first principles—combining thoughtful interface craft with resilient backend architecture. Whether modeling relational schemas, designing RESTful APIs, or tuning React rendering paths, I care deeply about clarity, maintainability, and real-world usability.',
  quote:
    'Programs must be written for people to read, and only incidentally for machines to execute.',
  quoteAuthor: 'Harold Abelson & Gerald Jay Sussman, SICP',
  currentFocus: ['React', 'ASP.NET', 'System Design'],
  stats: [
    {
      label: 'GitHub Repos',
      value: '42+',
      sublabel: 'Open source & builds',
    },
    {
      label: 'Live Projects',
      value: '18+',
      sublabel: 'Deployed in prod',
    },
    {
      label: 'Education',
      value: 'CSE',
      sublabel: '@ IUBAT, Dhaka',
    },
  ] satisfies ProfileStat[],
  socials: [
    {
      label: 'GitHub',
      handle: '@nazmul-d3v',
      href: 'https://github.com/nazmul-d3v',
      key: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'in/nazmul-d3v',
      href: 'https://www.linkedin.com/in/nazmul-d3v/',
      key: 'linkedin',
    },
    {
      label: 'X (Twitter)',
      handle: '@Nazmuldev_02',
      href: 'https://x.com/Nazmuldev_02',
      key: 'x',
    },
  ] satisfies SocialLink[],
};
