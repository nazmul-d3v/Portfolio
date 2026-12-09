export interface ResumeProject {
  title: string;
  year: string;
  stack: string[];
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  coursework?: string;
}

export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  label: string;
  items: string[];
}

export const RESUME_DATA = {
  fullName: 'MD. NAZMUL ISLAM',
  headline: 'Full Stack Engineer · Computer Science & Engineering Student',
  address: '75/7c North Manikdi, Momboritak Bazar, Dhaka Cantonment',
  phone: '+8801982-470982',
  email: 'hello.nazzmul@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nazmul-d3v/',
  linkedinLabel: 'linkedin.com/in/nazmul-d3v',
  github: 'https://github.com/nazmul-d3v',
  githubLabel: 'github.com/nazmul-d3v',
  photo: '/avatar.jpg',
  summary:
    'Full Stack Engineer and Computer Science & Engineering student specialising in React/Next.js frontends with server-side rendering, backed by Node.js, Express.js, MongoDB, and MySQL. Strong proficiency in JavaScript and TypeScript, with hands-on experience in API integration, JWT/OAuth authentication, and building cross-browser, mobile-responsive interfaces. Contributed to a range of production-grade projects including an e-commerce platform, a containerised gym management system, a real-time status page engine, and a Doctor Appointment Booking System. Currently advancing expertise in DevOps, CI/CD, and AWS. Seeking a Frontend Developer role where product craft, clean code, and delivery speed are prioritised.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science and Engineering',
      institution:
        'International University of Business Agriculture and Technology (IUBAT), Dhaka, Bangladesh',
      period: 'Sep 2023 – July 2027',
      coursework:
        'Data Structures & Algorithms, Database Management Systems, System Design & Architecture, Object-Oriented Programming (C++), Structural Programming (C), Visual Programming (C#)',
    },
    {
      degree: 'Higher Secondary Certificate (HSC) — Science',
      institution: 'Adamjee Cantonment College, Dhaka, Bangladesh',
      period: '2020 – 2022',
      gpa: 'GPA: 5.00 / 5.00',
    },
    {
      degree: 'Secondary School Certificate (SSC) — Science',
      institution: 'Adamjee Cantonment Public School, Dhaka, Bangladesh',
      period: '2014 – 2020',
      gpa: 'GPA: 5.00 / 5.00',
    },
  ] satisfies ResumeEducation[],
  experience: [
    {
      role: 'Freelance Full Stack Developer',
      company: 'Upwork · Remote',
      period: '2022 – Present',
      bullets: [
        'Delivered full-stack web development projects on Upwork, handling frontend implementation, backend integration, and end-to-end deployment for clients across diverse industries.',
        'Built responsive, performant frontends with React and Next.js; integrated REST APIs, third-party services, and authentication flows.',
        'Managed client communication, requirements gathering, iterative delivery, and post-launch support independently.',
      ],
    },
  ] satisfies ResumeExperience[],
  skills: [
    {
      label: 'Languages',
      items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'C++', 'C#', 'PHP', 'SQL'],
    },
    {
      label: 'Frontend',
      items: ['React', 'Next.js 14 (SSR)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Redux', 'Framer Motion'],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'Express.js', 'FastAPI', 'ASP.NET Core 8', 'REST APIs'],
    },
    {
      label: 'Databases & DevOps',
      items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Docker', 'Git', 'GitHub', 'Linux (Ubuntu/Debian)', 'Nginx'],
    },
    {
      label: 'Auth & Security',
      items: ['JWT', 'Role-Based Access Control (RBAC)', 'bcrypt', 'Google OAuth', 'Helmet', 'Express Rate Limit', 'CORS'],
    },
    {
      label: 'Integrations & Tools',
      items: ['Stripe API', 'Cloudinary', 'Nodemailer', 'PDFKit', 'Figma', 'Postman'],
    },
    {
      label: 'In Progress',
      items: ['CI/CD', 'AWS Basics', 'Socket.IO', 'Agile/Scrum', 'Generative & Agentic AI'],
    },
    {
      label: 'Soft Skills',
      items: ['UI/UX Intuition', 'Technical Communication', 'Cross-functional Collaboration', 'Problem Solving'],
    },
  ] satisfies ResumeSkillGroup[],
  projects: [
    {
      title: 'Heeds Ceramics – E-Commerce Website',
      year: '2026',
      stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      bullets: [
        'Developed a responsive ceramics and sanitaryware e-commerce website with organized product catalogs.',
        'Added product images, brand TVC/video section, and responsive UI.',
        'Deployed and maintained the project using GitHub and Vercel.',
      ],
    },
    {
      title: 'Sail & Stitch – E-Commerce Website',
      year: '2026',
      stack: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
      bullets: [
        'Developed a responsive fashion e-commerce website with organized product categories and a modern user interface.',
        'Implemented product search, filtering, pricing features, navigation, and responsive layouts using React and Tailwind CSS.',
        'Deployed and maintained the project using GitHub and Vercel.',
      ],
    },
    {
      title: 'Status Page Engine (Semester Project)',
      year: '2026',
      stack: ['Next.js 14', 'ASP.NET Core 8', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      bullets: [
        'Co-developing a self-hosted, real-time status page engine inspired by status.claude.ai, targeting a recruiter-ready GitHub portfolio release.',
        'Responsible for the full Next.js 14 frontend: real-time UI updates, service status dashboards, and incident timelines — containerised alongside the ASP.NET Core 8 API and PostgreSQL backend with Docker.',
      ],
    },
    {
      title: 'Artwork E-Commerce Platform',
      year: '2024',
      stack: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT', 'Google OAuth', 'Cloudinary'],
      bullets: [
        'Built and owned the full frontend of a production-grade, server-side rendered artwork e-commerce platform: product listings, user dashboard, cart, and checkout flows with a polished, mobile-responsive UI across browsers.',
        'Integrated with a Node.js/Express.js backend supporting JWT and Google OAuth authentication, Stripe payment processing, Cloudinary image storage, and automated PDF invoice delivery.',
        'Implemented JWT-based Role-Based Access Control and enforced API security with Helmet, Express Rate Limit, and CORS; collaborated on optimised MongoDB/Mongoose data models for products, orders, and user profiles.',
      ],
    },
    {
      title: 'Grindhouse Gym Management System',
      year: '2024',
      stack: ['PHP', 'MySQL', 'Docker Compose', 'phpMyAdmin'],
      bullets: [
        'Designed and built the frontend UI for a fully containerised gym management web application backed by a relational MySQL schema, enabling intuitive management of members, subscriptions, and attendance records.',
        'Entire stack — web app, MySQL database, and phpMyAdmin — deploys with a single Docker Compose command, demonstrating production-ready deployment discipline.',
      ],
    },
    {
      title: 'Doctor Appointment Booking System',
      year: '2023',
      stack: ['C++', 'OOP', 'nlohmann/json', 'File I/O'],
      bullets: [
        'Contributed to a console-based appointment booking system in C++ with patient registration, login, and appointment management workflows.',
        'Implemented robust input validation, double-booking prevention, and JSON-based state persistence using nlohmann/json.',
      ],
    },
  ] satisfies ResumeProject[],
  courses: [
    'The Complete React Developer Course (w/ Redux, Hooks, GraphQL) — Udemy',
    'Next.js 14 & React — The Complete Guide — Udemy',
    'JavaScript: The Advanced Concepts — Udemy',
    'Full Stack Generative & Agentic AI with Python — Udemy',
    'The Ultimate DevOps Bootcamp — Udemy',
    'NodeJS — The Complete Guide (MVC, REST APIs, GraphQL, Deno) — Udemy',
  ],
  languages: [
    { name: 'Bengali', level: 'Native' },
    { name: 'English', level: 'Fluent (Professional Working Proficiency)' },
    { name: 'Hindi', level: 'Conversational' },
  ],
};
