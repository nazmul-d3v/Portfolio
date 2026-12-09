export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'designing-apple-style-bento-grid-react-tailwind',
    title: 'Designing an Apple-Style Bento Grid with React & Tailwind CSS',
    excerpt:
      'How subtle 1px borders, 12-column CSS grids, cursor-tracking radial spotlights, and disciplined typography create a calm, Linear-grade interface.',
    date: 'Feb 18, 2026',
    readTime: '5 min read',
    tags: ['React', 'Tailwind CSS', 'UI/UX'],
    content: `# Designing an Apple-Style Bento Grid with React & Tailwind CSS

When you look at modern developer-first interfaces like **Linear**, **Raycast**, or Apple's product spec sheets, the magic rarely comes from heavy drop shadows or loud gradients. Instead, it comes from **restraint**: crisp 1px borders, disciplined spacing, and subtle surface hierarchy.

## 1. The 12-Column Rhythm

A 12-column CSS Grid gives you asymmetric flexibility without breaking alignment:

\`\`\`tsx
<div className="grid grid-cols-1 md:grid-cols-12 gap-4">
  <BentoCard className="md:col-span-8">Intro & CTA</BentoCard>
  <BentoCard className="md:col-span-4">Identity</BentoCard>
  <BentoCard className="md:col-span-4">Live Clock</BentoCard>
  <BentoCard className="md:col-span-4">Socials</BentoCard>
  <BentoCard className="md:col-span-4">Metrics</BentoCard>
</div>
\`\`\`

Because every row sums to \`12\` on desktop (\`md:\`) and stacks cleanly to \`1\` column on mobile, there are zero awkward gaps or orphaned cards.

## 2. Surface Contrast Over Heavy Shadows

In dark mode (\`#09090B\` canvas with \`#111113\` cards), traditional box-shadows disappear. What separates a card from the background is a **hairline border** (\`rgba(255, 255, 255, 0.08)\`) paired with a subtle top highlight or radial spotlight.

In light mode (\`#FAFAFA\` canvas with \`#FFFFFF\` cards), flipping the hairline to \`rgba(0, 0, 0, 0.08)\` plus a soft ambient shadow preserves the exact same visual weight.

## 3. Cursor-Tracking Radial Spotlight

Tracking mouse coordinates relative to the card's bounding box lets you project a faint radial gradient underneath the content:

\`\`\`tsx
const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
};
\`\`\`

Keep the opacity low (around \`0.08\` to \`0.12\` for indigo/blue) and disable hover-lift transforms when \`prefers-reduced-motion\` is active.

## Key Takeaways

- **Pair sans + mono intentionally**: Use \`Inter\` for human prose and \`JetBrains Mono\` for timestamps, badges, and tech pills.
- **Respect motion preferences**: Use \`framer-motion\`'s \`useReducedMotion()\` hook so accessibility never takes a back seat.
- **Keep radii consistent**: Sticking to \`rounded-2xl\` and \`rounded-3xl\` makes the entire grid feel like one cohesive hardware object.
`,
  },
  {
    slug: 'lessons-learned-deploying-8-apps-vercel-render',
    title: 'Lessons Learned Deploying 8+ Real-World Apps on Vercel & Render',
    excerpt:
      'Practical notes from shipping full-stack ERP tools, e-commerce storefronts, and academic portals—from SPA rewrite rules to cold starts and env hygiene.',
    date: 'Jan 29, 2026',
    readTime: '6 min read',
    tags: ['Deployment', 'Vercel', 'Render'],
    content: `# Lessons Learned Deploying 8+ Real-World Apps on Vercel & Render

Shipping an application locally on \`localhost:5173\` is only half the journey. Across deploying **8+ live projects**—ranging from an **ERP Management System** and **Electro Mart** on Vercel to a **Student Management System** on Render—a few real-world lessons repeat every single time.

## 1. Never Forget SPA Routing Rewrites

Client-side routers like \`react-router-dom\` handle \`/blog/my-article\` smoothly inside the browser. But the moment a user refreshes the page or shares that link directly, the static server looks for an actual \`/blog/my-article/index.html\` file and throws a **404**.

On Vercel, a 5-line \`vercel.json\` fixes this permanently:

\`\`\`json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
\`\`\`

## 2. Separate Static Edge Frontends from Stateful Backends

| Workload | Best Fit | Why |
| :--- | :--- | :--- |
| React / Vite SPAs | **Vercel** | Global edge CDN, instant preview URLs, zero-config builds |
| Persistent Node / Express APIs | **Render** | Long-lived process model, straightforward environment secrets |

Understanding where each piece belongs saves hours of fighting serverless timeouts or misconfigured CORS headers.

## 3. Environment Variables & Graceful Fallbacks

Never hardcode API keys in source files. Prefix public client tokens properly (e.g., \`VITE_WEB3FORMS_KEY\`), document every variable in \`.env.example\`, and always build a clean fallback UI or \`mailto:\` path if a key is missing in a fresh clone.

## 4. Verify Production Builds Before Pushing

A surprising number of TypeScript issues slip past \`vite dev\` because dev servers skip full type-checking. Running both commands before every release catches issues early:

\`\`\`bash
npx tsc --noEmit && npm run build
\`\`\`

Shipping regularly builds engineering intuition faster than any tutorial ever could.
`,
  },
  {
    slug: 'structuring-scalable-full-stack-apps-cse-student',
    title: 'Structuring Scalable Full-Stack Applications as a CSE Student',
    excerpt:
      'Connecting university fundamentals—OOP, DBMS normalization, and Data Structures—to clean React & ASP.NET / Node.js production codebases.',
    date: 'Jan 10, 2026',
    readTime: '5 min read',
    tags: ['System Design', 'ASP.NET', 'Architecture'],
    content: `# Structuring Scalable Full-Stack Applications as a CSE Student

At university, it is easy to treat **Data Structures**, **OOP**, and **DBMS** as isolated exam subjects while treating web development as "just wiring components together." In practice, the best full-stack codebases are where those two worlds meet.

## 1. Design the Data Model Before the UI

Before writing a single React component for projects like **ERP Management System** or **Cash Manager**, map out your entities and relationships:

- **Normalization matters**: Avoid duplicating mutable entity names across transaction rows; reference stable IDs.
- **Explicit types as contracts**: Mirror your backend DTOs in TypeScript interfaces so frontend and backend agree on every field.

\`\`\`ts
export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  createdAt: string;
}
\`\`\`

## 2. Keep Business Logic Out of UI Components

Whether your backend runs on **ASP.NET Core** or **Node.js + Express**, follow clear separation of concerns:

1. **Controllers / Routes**: Validate input, check auth, and map HTTP status codes.
2. **Services**: Enforce domain rules (e.g., inventory cannot drop below zero).
3. **Repositories / Queries**: Handle SQL Server, PostgreSQL, or MongoDB persistence cleanly.

On the frontend, mirror that discipline: keep data files, hooks, and reusable UI primitives separate from page sections.

## 3. Optimize for the Next Reader

As Abelson and Sussman famously wrote in *SICP*:

> "Programs must be written for people to read, and only incidentally for machines to execute."

Writing small, single-purpose functions and predictable folder structures means your future self—or a teammate reviewing your PR—can understand a module in seconds instead of hours.
`,
  },
];
