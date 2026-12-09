export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Experience';
  title: string;
  organization: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  highlights: string[];
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'upwork-freelance',
    type: 'Experience',
    title: 'Freelance Full Stack Developer',
    organization: 'Upwork',
    location: 'Remote',
    period: '2022 – Present',
    current: true,
    description:
      'Delivered full-stack web development projects for clients across diverse industries—handling React/Next.js frontend architecture, REST API & auth integration, and end-to-end deployment.',
    highlights: [
      'React & Next.js',
      'Node.js & Express.js',
      'REST APIs & Auth',
      'Client Delivery',
    ],
  },
  {
    id: 'iubat-cse',
    type: 'Education',
    title: 'B.Sc. in Computer Science and Engineering',
    organization: 'International University of Business Agriculture and Technology (IUBAT)',
    location: 'Dhaka, Bangladesh',
    period: 'Sep 2023 – July 2027',
    current: true,
    description:
      'Pursuing undergraduate studies in Computer Science & Engineering with a focus on software engineering, databases, and full-stack system architecture.',
    highlights: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'System Design & Architecture',
      'OOP (C++)',
      'Structural Programming (C)',
      'Visual Programming (C#)',
    ],
  },
  {
    id: 'independent-builder',
    type: 'Experience',
    title: 'Full-Stack Web Development & Open Source Projects',
    organization: 'Independent Builder',
    location: 'Dhaka, Bangladesh',
    period: '2024 – Present',
    current: true,
    description:
      'Architected, built, and deployed 18+ production web applications across Vercel, Render, and Docker—spanning e-commerce platforms, a real-time status page engine, AI tools, and management systems.',
    highlights: [
      'Next.js 14 (SSR)',
      'ASP.NET Core 8',
      'Docker & PostgreSQL',
      'MongoDB & MySQL',
    ],
  },
  {
    id: 'adamjee-college',
    type: 'Education',
    title: 'Higher Secondary Certificate (HSC) — Science',
    organization: 'Adamjee Cantonment College',
    location: 'Dhaka, Bangladesh',
    period: '2020 – 2022',
    current: false,
    description:
      'Completed Higher Secondary education in the Science track with a perfect GPA of 5.00 / 5.00.',
    highlights: ['GPA: 5.00 / 5.00', 'Science', 'Mathematics', 'Physics', 'ICT'],
  },
  {
    id: 'adamjee-school',
    type: 'Education',
    title: 'Secondary School Certificate (SSC) — Science',
    organization: 'Adamjee Cantonment Public School',
    location: 'Dhaka, Bangladesh',
    period: '2014 – 2020',
    current: false,
    description:
      'Completed Secondary School education in the Science track with a perfect GPA of 5.00 / 5.00.',
    highlights: ['GPA: 5.00 / 5.00', 'Science', 'Higher Mathematics', 'ICT'],
  },
];
