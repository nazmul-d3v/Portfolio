export type ProjectCategory =
  | 'Full Stack'
  | 'E-Commerce'
  | 'Web App'
  | 'Frontend / UI'
  | 'Systems & C++';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  gradient: string;
  accentColor: string;
  year: string;
}

export interface ArchiveRepo {
  name: string;
  topic: string;
  language: string;
  url: string;
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'E-Commerce',
  'Web App',
  'Frontend / UI',
  'Systems & C++',
];

export const PROJECTS: Project[] = [
  {
    id: 'erp-management-system',
    title: 'ERP Management System',
    category: 'Full Stack',
    featured: true,
    year: '2026',
    summary:
      'End-to-end enterprise resource planning suite unifying inventory, invoicing, employee operations, and real-time analytics.',
    problem:
      'Small and mid-sized teams often juggle fragmented spreadsheets for inventory tracking, billing, and HR records, leading to stock discrepancies and slow reporting.',
    solution:
      'Engineered a modular full-stack ERP workspace with C#/ASP.NET architecture, centralized database models, and instant dashboard KPIs for operations managers.',
    features: [
      'Unified inventory, order, and billing lifecycle tracking',
      'Interactive analytics dashboard with live status summaries',
      'Role-oriented CRUD modules with clean form validation',
      'Responsive enterprise layout engineered for desktop & tablet',
    ],
    techStack: ['C#', 'ASP.NET', 'TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://erp-management-system-nu.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/ERP-Management-System',
    gradient: 'from-indigo-500/25 via-blue-500/15 to-cyan-500/10',
    accentColor: 'text-indigo-400',
  },
  {
    id: 'voltrix',
    title: 'Voltrix',
    category: 'Full Stack',
    featured: true,
    year: '2026',
    summary:
      'Enterprise full-stack e-commerce platform combining a Next.js 14 frontend with an ASP.NET Core backend architecture.',
    problem:
      'Modern commerce platforms require strict separation between fast storefront rendering and strongly typed enterprise order/catalog APIs.',
    solution:
      'Architected a decoupled Next.js 14 + TypeScript storefront backed by an ASP.NET Core REST API with clean domain modeling and scalable endpoints.',
    features: [
      'Next.js 14 TypeScript storefront with modern UI primitives',
      'ASP.NET Core backend API for catalog, orders, and users',
      'Strongly typed contracts across frontend and backend',
      'Modular enterprise folder structure built for scale',
    ],
    techStack: ['Next.js 14', 'TypeScript', 'ASP.NET Core', 'C#', 'REST API'],
    githubUrl: 'https://github.com/nazmul-d3v/Voltrix',
    gradient: 'from-violet-500/25 via-indigo-500/15 to-blue-500/10',
    accentColor: 'text-violet-400',
  },
  {
    id: 'electro-mart',
    title: 'Electro Mart',
    category: 'E-Commerce',
    year: '2026',
    summary:
      'High-conversion consumer electronics storefront featuring dynamic category filtering, persistent cart state, and sleek checkout UX.',
    problem:
      'Electronics shoppers face cluttered product catalogs with sluggish filtering and confusing cart workflows on mobile devices.',
    solution:
      'Built a fast, product-first storefront with instant search/category filtering, structured spec previews, and a friction-free shopping cart.',
    features: [
      'Instant multi-category product browsing & search filtering',
      'Persistent shopping cart with quantity & subtotal updates',
      'Clean product detail showcase with pricing & specs',
      'Mobile-optimized storefront grid deployed on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'E-Commerce UI', 'Vercel'],
    liveUrl: 'https://electro-mart-m2sg.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/ElectroMart-',
    gradient: 'from-blue-500/25 via-indigo-500/15 to-violet-500/10',
    accentColor: 'text-blue-400',
  },
  {
    id: 'ai-voice-speaker',
    title: 'Ai-Spicker Sonic Play',
    category: 'Web App',
    year: '2026',
    summary:
      'Ultra-realistic Bangla & English AI voice generator web app built with Next.js 15, TypeScript, and Tailwind CSS.',
    problem:
      'Natural-sounding Bengali text-to-speech tools are often hard to access inside a clean, fast browser studio.',
    solution:
      'Built a Next.js 15 TypeScript voice synthesis interface supporting realistic Bangla and English speech generation with instant playback.',
    features: [
      'Bangla & English AI text-to-speech synthesis workflow',
      'Interactive audio playback and studio-style controls',
      'Built with Next.js 15.5, TypeScript, and Tailwind CSS',
      'Deployed cleanly on Vercel edge infrastructure',
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'AI Speech', 'Vercel'],
    liveUrl: 'https://ai-voice-speaker.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/Ai-voice-speaker-',
    gradient: 'from-fuchsia-500/20 via-indigo-500/15 to-blue-500/10',
    accentColor: 'text-fuchsia-400',
  },
  {
    id: 'keyora',
    title: 'Keyora',
    category: 'Web App',
    year: '2026',
    summary:
      'Precision speed typing trainer and competitive leaderboard platform crafted for developers, typists, and keyboard enthusiasts.',
    problem:
      'Generic typing test sites feel cluttered and lack crisp real-time telemetry for tracking speed and accuracy gains.',
    solution:
      'Engineered a TypeScript-powered speed typing trainer with instant WPM/accuracy metrics and competitive leaderboard features.',
    features: [
      'Real-time WPM, accuracy, and keystroke feedback',
      'Competitive leaderboard and practice modes',
      'Minimal distraction-free developer aesthetic',
      'Responsive TypeScript frontend on Vercel',
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://keyora-lyart.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/Keyora',
    gradient: 'from-cyan-500/25 via-indigo-500/15 to-emerald-500/10',
    accentColor: 'text-cyan-400',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    category: 'Web App',
    year: '2026',
    summary:
      'AI-powered Resume Analyzer featuring ATS scoring, resume parsing, job description matching, and actionable improvement suggestions.',
    problem:
      'Job seekers struggle to gauge how well their resume matches ATS filters and specific job descriptions before applying.',
    solution:
      'Created an intelligent resume analysis web app that parses resumes, scores ATS compatibility, and generates targeted feedback.',
    features: [
      'Automated ATS compatibility scoring & keyword analysis',
      'Resume parsing paired with job description matching',
      'AI-generated resume improvement recommendations',
      'Fast web interface deployed on Vercel',
    ],
    techStack: ['HTML5', 'JavaScript', 'AI Parsing', 'ATS Scoring', 'Vercel'],
    liveUrl: 'https://ai-resume-analyzer.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/AI-Resume-Analyzer',
    gradient: 'from-indigo-500/20 via-emerald-500/15 to-teal-500/10',
    accentColor: 'text-indigo-400',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Full Stack',
    year: '2026',
    summary:
      'Academic administration platform for managing student enrollments, course records, attendance, and grade reporting.',
    problem:
      'Managing student cohorts, course enrollments, and academic records manually increases administrative overhead and data entry errors.',
    solution:
      'Architected a Python-backed full-stack academic portal hosted on Render with structured student profiles and reliable persistence.',
    features: [
      'Complete student enrollment & profile management',
      'Course assignment, search, and cohort filtering',
      'Persistent Python backend deployed on Render',
      'Clean administrative dashboard for quick record updates',
    ],
    techStack: ['Python', 'Full Stack', 'Database', 'Render'],
    liveUrl: 'https://student-management-system-8mxq.onrender.com/',
    githubUrl: 'https://github.com/nazmul-d3v/Student-Management-System',
    gradient: 'from-emerald-500/20 via-teal-500/15 to-cyan-500/10',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Full Stack',
    year: '2026',
    summary:
      'Healthcare administration portal supporting authenticated staff login, patient records, and hospital workflow coordination.',
    problem:
      'Clinics and hospital desks need structured authentication and centralized patient management instead of paper logs.',
    solution:
      'Developed a PHP-based Hospital Management System with login-gated access and structured clinical administration views.',
    features: [
      'Role-gated staff login and session management',
      'Patient record and appointment tracking workflows',
      'Clean tabular views for hospital operations',
      'Live deployment accessible via Vercel',
    ],
    techStack: ['PHP', 'HTML5', 'CSS3', 'MySQL', 'Vercel'],
    liveUrl: 'https://hospital-management-system-rho-two.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/Hospital_management_system-',
    gradient: 'from-rose-500/20 via-blue-500/15 to-indigo-500/10',
    accentColor: 'text-rose-400',
  },
  {
    id: 'cash-manager',
    title: 'Cash Manager',
    category: 'Web App',
    year: '2026',
    summary:
      'Personal finance and cashflow tracker built for rapid daily expense logging, balance visibility, and spending insights.',
    problem:
      'Many budgeting apps overwhelm users with complex setup before they can record a simple daily income or expense entry.',
    solution:
      'Designed a distraction-free cashflow manager backed by Python logic with instant transaction entry and clear financial summaries.',
    features: [
      'Fast income & expense logging with category tags',
      'Real-time net balance and cashflow breakdown',
      'Transaction history filtering and audit-friendly list',
      'Deployed live on Vercel for instant access',
    ],
    techStack: ['Python', 'Web App', 'Finance UI', 'Vercel'],
    liveUrl: 'https://cash-manager-ten.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/Cash-Manager',
    gradient: 'from-emerald-500/25 via-indigo-500/10 to-zinc-500/10',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'statusenzin',
    title: 'Status Page Engine (StatusEnzin)',
    category: 'Full Stack',
    year: '2026',
    summary:
      'Self-hosted real-time status page engine inspired by status.claude.ai—Next.js 14 frontend containerised with ASP.NET Core 8 & PostgreSQL.',
    problem:
      'Engineering teams need a self-hosted, real-time status surface to communicate component health and incident timelines reliably.',
    solution:
      'Co-developed the full Next.js 14 frontend with real-time UI updates, service dashboards, and incident timelines, containerised alongside ASP.NET Core 8 and PostgreSQL via Docker.',
    features: [
      'Real-time service status dashboards & incident timelines',
      'Next.js 14 + Tailwind CSS frontend with live UI updates',
      'ASP.NET Core 8 API backed by PostgreSQL',
      'Full-stack Docker containerisation & Vercel preview',
    ],
    techStack: ['Next.js 14', 'ASP.NET Core 8', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
    liveUrl: 'https://statusenzin.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/statusenzin',
    gradient: 'from-cyan-500/20 via-blue-500/15 to-indigo-500/10',
    accentColor: 'text-cyan-400',
  },
  {
    id: 'artwork-ecommerce-platform',
    title: 'Artwork E-Commerce Platform',
    category: 'Full Stack',
    year: '2024',
    summary:
      'Production-grade SSR artwork storefront with Next.js, Node.js/Express, MongoDB, Stripe checkout, Google OAuth, RBAC, and PDF invoices.',
    problem:
      'Independent art marketplaces need secure multi-role auth, high-resolution media delivery, online payments, and automated invoicing.',
    solution:
      'Built and owned the SSR Next.js frontend and integrated Node.js/Express APIs with JWT + Google OAuth, Stripe payments, Cloudinary storage, and PDFKit invoices.',
    features: [
      'Server-side rendered product catalog, cart, checkout & user dashboard',
      'JWT + Google OAuth authentication & Role-Based Access Control (RBAC)',
      'Stripe payment processing, Cloudinary media & automated PDFKit invoices',
      'Hardened Express API with Helmet, Express Rate Limit, CORS & Mongoose models',
    ],
    techStack: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT', 'OAuth', 'Cloudinary'],
    githubUrl: 'https://github.com/nazmul-d3v',
    gradient: 'from-rose-500/20 via-violet-500/15 to-indigo-500/10',
    accentColor: 'text-rose-400',
  },
  {
    id: 'grindhouse-gym-management',
    title: 'Grindhouse Gym Management System',
    category: 'Full Stack',
    year: '2024',
    summary:
      'Fully containerised gym management web app built with PHP, MySQL, phpMyAdmin, and single-command Docker Compose orchestration.',
    problem:
      'Gym administrators struggle with manual member renewals, subscription tracking, and local environment setup across machines.',
    solution:
      'Designed the web UI backed by a relational MySQL schema and packaged the entire PHP + MySQL + phpMyAdmin stack with Docker Compose.',
    features: [
      'Member registration, subscription tiers & attendance tracking',
      'Relational MySQL database schema with phpMyAdmin admin console',
      'Single-command full-stack deployment via Docker Compose',
      'Clean responsive operational dashboard UI',
    ],
    techStack: ['PHP', 'MySQL', 'Docker Compose', 'phpMyAdmin'],
    githubUrl: 'https://github.com/nazmul-d3v',
    gradient: 'from-amber-500/20 via-red-500/15 to-zinc-500/10',
    accentColor: 'text-amber-400',
  },
  {
    id: 'doctor-appointment-booking',
    title: 'Doctor Appointment Booking System',
    category: 'Systems & C++',
    year: '2023',
    summary:
      'Console-based C++ appointment booking system featuring patient registration, login, double-booking prevention, and JSON state persistence.',
    problem:
      'Clinic scheduling systems must strictly prevent overlapping doctor slots and persist patient records safely across sessions.',
    solution:
      'Contributed OOP C++ workflows with robust input validation, slot conflict checks, and structured File I/O persistence via nlohmann/json.',
    features: [
      'Patient registration, authentication & appointment management',
      'Double-booking prevention and strict input validation',
      'Persistent JSON state storage using nlohmann/json & File I/O',
      'Modular Object-Oriented C++ design',
    ],
    techStack: ['C++', 'OOP', 'nlohmann/json', 'File I/O'],
    githubUrl: 'https://github.com/nazmul-d3v',
    gradient: 'from-teal-500/20 via-emerald-500/15 to-cyan-500/10',
    accentColor: 'text-teal-400',
  },
  {
    id: 'phoneverse',
    title: 'PhoneVerse',
    category: 'Web App',
    year: '2026',
    summary:
      'Smartphone information and side-by-side comparison platform built with Python Flask, SQLAlchemy, Jinja2, and Bootstrap 5.',
    problem:
      'Buyers comparing smartphones across specs, cameras, and price tiers often jump between scattered spec sheets.',
    solution:
      'Built a responsive Flask + SQLAlchemy web application that organizes smartphone specs into clean searchable and comparable views.',
    features: [
      'Structured smartphone database powered by SQLAlchemy',
      'Server-rendered Jinja2 templates with Bootstrap 5 UI',
      'Side-by-side device specification browsing',
      'Clean Flask routing and modular Python codebase',
    ],
    techStack: ['Python', 'Flask', 'SQLAlchemy', 'Jinja2', 'Bootstrap 5'],
    githubUrl: 'https://github.com/nazmul-d3v/PhoneVerse',
    gradient: 'from-blue-500/20 via-cyan-500/15 to-slate-500/10',
    accentColor: 'text-blue-400',
  },
  {
    id: 'quizapp',
    title: 'QuizApp',
    category: 'Web App',
    year: '2026',
    summary:
      'Django-based Online Quiz Application featuring user authentication, participant profiles, randomized questions, and score tracking.',
    problem:
      'Students and educators need a straightforward self-hosted quiz engine with randomized question ordering and automated grading.',
    solution:
      'Developed a Django web app supporting username/email login, randomized question banks, and an interactive quiz dashboard.',
    features: [
      'User registration and username/email authentication',
      'Participant profile management & quiz dashboard',
      'Randomized questions and answer options per attempt',
      'Automated scoring powered by Django models',
    ],
    techStack: ['Python', 'Django', 'HTML5', 'SQLite'],
    githubUrl: 'https://github.com/nazmul-d3v/QuizApp',
    gradient: 'from-emerald-500/20 via-blue-500/15 to-indigo-500/10',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'practical-khata-pkhp',
    title: 'Practical Khata Help Point',
    category: 'Web App',
    year: '2026',
    summary:
      'SSC & HSC ready-made practical notebook service portal built with clean Bengali localization and direct order flows.',
    problem:
      'SSC and HSC students often spend excessive time sourcing accurate, board-standard practical diagrams and calculations.',
    solution:
      'Created a dedicated service web portal showcasing science practical khata packages with direct home-delivery ordering.',
    features: [
      'Bengali & English student-focused service showcase',
      'Structured SSC & HSC department offerings',
      'Clear call-to-action and mobile-friendly layout',
      'Fast static delivery on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    liveUrl: 'https://practical-khata-help-point-pkhp.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/Practical-Khata-Help-Point-PKHP',
    gradient: 'from-amber-500/20 via-emerald-500/15 to-teal-500/10',
    accentColor: 'text-amber-400',
  },
  {
    id: 'sail-and-stitch',
    title: 'Sail & Stitch',
    category: 'E-Commerce',
    year: '2026',
    summary:
      'Modern apparel and lifestyle e-commerce experience tailored with editorial lookbooks, size selection, and smooth cart interactions.',
    problem:
      'Apparel brands need visual storytelling alongside fast product discovery without sacrificing page responsiveness.',
    solution:
      'Crafted an editorial storefront layout with curated collections, responsive product cards, and intuitive cart management.',
    features: [
      'Editorial hero & curated apparel collection showcases',
      'Interactive cart & item variant selection',
      'Responsive lookbook grid across mobile and desktop',
      'Polished typography and modern brand presentation',
    ],
    techStack: ['JavaScript', 'React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://sail-stitch.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/Sail-Stitch',
    gradient: 'from-violet-500/20 via-fuchsia-500/10 to-indigo-500/10',
    accentColor: 'text-violet-400',
  },
  {
    id: 'ceramic-store',
    title: 'Heeds Ceramics — E-Commerce Website',
    category: 'E-Commerce',
    year: '2026',
    summary:
      'Responsive ceramics and sanitaryware e-commerce storefront featuring organized catalogs, brand TVC/video showcase, and crisp UI.',
    problem:
      'Ceramics and sanitaryware brands need structured product catalogs paired with engaging brand media without sacrificing mobile performance.',
    solution:
      'Developed a responsive ceramics storefront with organized product categories, high-res imagery, brand TVC/video section, and Vercel deployment.',
    features: [
      'Organized ceramics & sanitaryware product catalog',
      'Embedded brand TVC/video section & product galleries',
      'Responsive mobile-first layout built with HTML, CSS & JS',
      'Deployed & maintained via GitHub and Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    liveUrl: 'https://ceramic-eight-tan.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/Ceramic',
    gradient: 'from-amber-500/20 via-orange-500/10 to-rose-500/10',
    accentColor: 'text-amber-400',
  },
  {
    id: 'hexaboot',
    title: 'HEXABOOT — Bespoke Tailoring',
    category: 'E-Commerce',
    year: '2026',
    summary:
      'Editorial bespoke tailoring experience ("The Anatomy of a Suit") presenting seven movements of sartorial craftsmanship.',
    problem:
      'Luxury bespoke tailoring brands require narrative-driven digital storefronts that convey precision and heritage.',
    solution:
      'Designed an atmospheric, typography-led showcase walking visitors through bespoke suit craftsmanship and measurements.',
    features: [
      'Editorial storytelling across seven bespoke movements',
      'Custom CSS layout craftsmanship & visual pacing',
      'Responsive high-contrast luxury presentation',
      'Hosted live on Vercel',
    ],
    techStack: ['CSS3', 'HTML5', 'Editorial UI', 'Vercel'],
    liveUrl: 'https://hexaboot.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/HEXABOOT',
    gradient: 'from-zinc-500/25 via-amber-500/15 to-stone-500/10',
    accentColor: 'text-amber-400',
  },
  {
    id: 'ecommerce-management-system',
    title: 'E-Commerce Management System',
    category: 'E-Commerce',
    year: '2026',
    summary:
      'E-commerce management solution combining structured C++ inventory/order logic with a live deployed web showcase.',
    problem:
      'Managing product stock, order queues, and pricing consistency requires solid underlying data structures and business rules.',
    solution:
      'Implemented core store management logic in C++ alongside a live web-hosted deployment on Vercel.',
    features: [
      'Catalog, stock, and order management workflows',
      'Structured C++ data handling and validation',
      'Live accessible deployment on Vercel',
      'Clean separation of store operations',
    ],
    techStack: ['C++', 'Web UI', 'Vercel'],
    liveUrl: 'https://e-commerce-management-system-kohl.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/E-Commerce-Management-System',
    gradient: 'from-indigo-500/20 via-purple-500/15 to-pink-500/10',
    accentColor: 'text-indigo-400',
  },
  {
    id: 'neon-lamp-login',
    title: 'Neon Lamp Interactive Login',
    category: 'Frontend / UI',
    year: '2026',
    summary:
      'Futuristic hyper-realistic neon desk lamp authentication portal with real-time lighting physics, cord physics, and procedural sound.',
    problem:
      'Standard login pages feel static and forgettable compared to interactive micro-experiences.',
    solution:
      'Crafted an interactive login portal featuring a pull-cord neon desk lamp with volumetric light beams and synthesized sound effects.',
    features: [
      'Real-time volumetric lighting and glow physics',
      'Interactive pull-cord physics to toggle lamp illumination',
      'Procedural Web Audio sound synthesis on interaction',
      'Smooth authentication UI transitions on Vercel',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio', 'Vercel'],
    liveUrl: 'https://neno-lamp.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/Neno-lamp',
    gradient: 'from-amber-400/25 via-orange-500/15 to-yellow-500/10',
    accentColor: 'text-amber-400',
  },
  {
    id: 'css-flag-gallery',
    title: 'CSS Flag Gallery',
    category: 'Frontend / UI',
    year: '2026',
    summary:
      'Precision CSS art showcase rendering world flags purely with semantic HTML and modern CSS geometry, gradients, and positioning.',
    problem:
      'Demonstrating mastery of CSS layout engines, aspect ratios, clip-paths, and gradients without relying on external SVG/PNG assets.',
    solution:
      'Engineered an interactive gallery of flags constructed purely in CSS, highlighting geometric accuracy and responsive scaling.',
    features: [
      '100% pure CSS geometric flag implementations (no image assets)',
      'Clean gallery grid with hover inspection & labels',
      'Mastery of Flexbox, Grid, gradients, and CSS positioning',
      'Lightweight zero-bloat frontend architecture',
    ],
    techStack: ['CSS3', 'HTML5', 'Flexbox / Grid', 'Vercel'],
    liveUrl: 'https://css-flag-gallery.vercel.app/',
    githubUrl: 'https://github.com/nazmul-d3v/css_flag_gallery',
    gradient: 'from-rose-500/20 via-indigo-500/15 to-blue-500/10',
    accentColor: 'text-rose-400',
  },
  {
    id: 'digital-product-landing',
    title: 'Digital Product Landing Page',
    category: 'Frontend / UI',
    year: '2026',
    summary:
      'Clean, conversion-focused digital product landing page showcasing modern CSS layout hierarchy and responsive sections.',
    problem:
      'Digital products need clear above-the-fold messaging, structured feature blocks, and responsive pricing/CTA sections.',
    solution:
      'Designed and deployed a sharp, fast-loading CSS landing page built for product launches.',
    features: [
      'Responsive hero and feature breakdown sections',
      'Clean modern CSS styling and visual hierarchy',
      'Lightweight static asset delivery',
      'Deployed live on Vercel',
    ],
    techStack: ['CSS3', 'HTML5', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://landing-page-beta-ten-91.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/landing-page',
    gradient: 'from-blue-500/20 via-teal-500/15 to-emerald-500/10',
    accentColor: 'text-blue-400',
  },
  {
    id: 'html-practice-showcase',
    title: 'HTML Practice Showcase',
    category: 'Frontend / UI',
    year: '2026',
    summary:
      'Foundational semantic HTML5 showcase demonstrating clean document structure, forms, tables, and accessible web markup.',
    problem:
      'Strong frontend engineering starts with semantic HTML structure and accessibility before layering frameworks.',
    solution:
      'Published a structured HTML5 reference and practice showcase deployed live on Vercel.',
    features: [
      'Semantic HTML5 layout and structural elements',
      'Interactive form and table markup patterns',
      'Zero-dependency fast static page',
      'Deployed on Vercel',
    ],
    techStack: ['HTML5', 'Semantic Web', 'Vercel'],
    liveUrl: 'https://html-green-delta.vercel.app',
    githubUrl: 'https://github.com/nazmul-d3v/html',
    gradient: 'from-orange-500/20 via-rose-500/10 to-amber-500/10',
    accentColor: 'text-orange-400',
  },
  {
    id: 'emergency-route-optimization',
    title: 'Emergency Route Optimization',
    category: 'Systems & C++',
    year: '2026',
    summary:
      'C++17 graph algorithms project computing fastest emergency dispatch routes using Dijkstra’s shortest-path algorithm.',
    problem:
      'Emergency response vehicles must find minimum-latency paths across weighted road networks under real-time constraints.',
    solution:
      'Modeled road intersections as weighted graphs in C++17 and implemented Dijkstra’s algorithm for optimal emergency routing.',
    features: [
      'Weighted graph representation of city/emergency routes',
      'Dijkstra shortest-path calculation with priority queues',
      'Written in clean, modern C++17',
      'Applied Data Structures & Algorithms system',
    ],
    techStack: ['C++17', 'Dijkstra Algorithm', 'Graphs', 'DSA'],
    githubUrl: 'https://github.com/nazmul-d3v/Emergency-Route-Optimization',
    gradient: 'from-rose-500/25 via-orange-500/15 to-amber-500/10',
    accentColor: 'text-rose-400',
  },
  {
    id: 'design-hotel-room-system',
    title: 'Design a Hotel Room System',
    category: 'Systems & C++',
    year: '2026',
    summary:
      'Object-oriented C++17 hotel room reservation and management system modeling room availability, check-ins, and billing.',
    problem:
      'Hospitality systems require clean encapsulation of room states, guest reservations, and stay calculations.',
    solution:
      'Built an OOP-driven C++17 hotel management system with modular classes for rooms, guests, and bookings.',
    features: [
      'Room availability tracking and reservation lifecycle',
      'Clean C++17 Object-Oriented class hierarchy',
      'Guest booking, check-in, and checkout billing logic',
      'Console-driven interactive management flow',
    ],
    techStack: ['C++17', 'OOP', 'System Design'],
    githubUrl: 'https://github.com/nazmul-d3v/Design-a-Hotel-Room-system',
    gradient: 'from-indigo-500/20 via-blue-500/15 to-slate-500/10',
    accentColor: 'text-indigo-400',
  },
  {
    id: 'system-for-online-store',
    title: 'System for an Online Store',
    category: 'Systems & C++',
    year: '2026',
    summary:
      'C++17 OOP online store engine handling product catalogs, shopping carts, inventory deductions, and checkout totals.',
    problem:
      'Simulating an e-commerce backend in pure C++ demands disciplined memory/object modeling and inventory invariants.',
    solution:
      'Designed an object-oriented online store system in C++17 encapsulating products, cart items, and order processing.',
    features: [
      'Modular Product, Cart, and Order C++17 classes',
      'Inventory validation on checkout',
      'Clean object-oriented inheritance & encapsulation',
      'CLI store simulation workflow',
    ],
    techStack: ['C++17', 'OOP', 'Data Structures'],
    githubUrl: 'https://github.com/nazmul-d3v/System-for-an-online-store',
    gradient: 'from-emerald-500/20 via-cyan-500/15 to-blue-500/10',
    accentColor: 'text-emerald-400',
  },
  {
    id: 'telegram-jokerbot',
    title: 'Telegram JokerBot',
    category: 'Web App',
    year: '2024',
    summary:
      'Lightweight JavaScript Telegram bot delivering on-demand jokes and automated chat command responses.',
    problem:
      'Adding lightweight entertainment and interactive command handling inside Telegram group chats.',
    solution:
      'Built a JavaScript Telegram bot integrating Telegram Bot API webhooks/polling and curated joke responses.',
    features: [
      'Telegram Bot API command handling',
      'Instant automated joke delivery in chat',
      'Lightweight Node.js / JavaScript architecture',
      'Easy environment-driven bot token setup',
    ],
    techStack: ['JavaScript', 'Node.js', 'Telegram Bot API'],
    githubUrl: 'https://github.com/nazmul-d3v/Telegram-JokerBot',
    gradient: 'from-sky-500/20 via-blue-500/15 to-indigo-500/10',
    accentColor: 'text-sky-400',
  },
];

export const CPP_DSA_ARCHIVE: ArchiveRepo[] = [
  {
    name: 'Binary_Seatch_tree',
    topic: 'Binary Search Tree',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Binary_Seatch_tree',
  },
  {
    name: 'Inorder_tree',
    topic: 'Inorder Tree Traversal',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Inorder_tree',
  },
  {
    name: 'pre_order_tree',
    topic: 'Preorder Tree Traversal',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/pre_order_tree',
  },
  {
    name: 'if_else_DSA',
    topic: 'DSA Conditional Logic',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/if_else_DSA',
  },
  {
    name: '-Do-You-Love-Your-Hero-and-His-Two-Hit-Multi-Target-Attacks.cpp',
    topic: 'Competitive Programming',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/-Do-You-Love-Your-Hero-and-His-Two-Hit-Multi-Target-Attacks.cpp',
  },
  {
    name: 'overall_Inheritance',
    topic: 'OOP Inheritance',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/overall_Inheritance',
  },
  {
    name: 'Ambiguity-Resolution-',
    topic: 'Multiple Inheritance Ambiguity',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Ambiguity-Resolution-',
  },
  {
    name: 'Constructor-Handling-',
    topic: 'OOP Constructors',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Constructor-Handling-',
  },
  {
    name: 'Constructor-full-coverup',
    topic: 'Constructor Deep Dive',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Constructor-full-coverup',
  },
  {
    name: 'Constructor-Overloading',
    topic: 'Constructor Overloading',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Constructor-Overloading',
  },
  {
    name: 'Constructor_C-',
    topic: 'C++ Constructors',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Constructor_C-',
  },
  {
    name: 'Inline_Function',
    topic: 'Inline Functions',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Inline_Function',
  },
  {
    name: 'Array-as-object_c-',
    topic: 'Arrays of Objects',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/Array-as-object_c-',
  },
  {
    name: 'class-object',
    topic: 'Classes & Objects',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/class-object',
  },
  {
    name: 'All-in-one',
    topic: 'C++ OOP Practice Bundle',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/All-in-one',
  },
  {
    name: 'All_in_one',
    topic: 'OOP Reference Repo',
    language: 'C++',
    url: 'https://github.com/nazmul-d3v/All_in_one',
  },
];
