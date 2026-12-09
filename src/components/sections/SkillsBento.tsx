import { Cpu, Database, Layout, Server } from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeading } from '../ui/SectionHeading';
import { MARQUEE_TECH, SKILL_CATEGORIES, type SkillCategory } from '../../data/skills';

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { iconBg: string; pill: string; spotlight: string }
> = {
  indigo: {
    iconBg: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    pill: 'hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-300',
    spotlight: 'rgba(99, 102, 241, 0.14)',
  },
  blue: {
    iconBg: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    pill: 'hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-300',
    spotlight: 'rgba(59, 130, 246, 0.14)',
  },
  emerald: {
    iconBg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    pill: 'hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-300',
    spotlight: 'rgba(16, 185, 129, 0.14)',
  },
  violet: {
    iconBg: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    pill: 'hover:border-violet-500/40 hover:text-violet-600 dark:hover:text-violet-300',
    spotlight: 'rgba(139, 92, 246, 0.14)',
  },
};

function categoryIcon(id: string) {
  switch (id) {
    case 'frontend':
      return <Layout className="h-4 w-4" />;
    case 'backend':
      return <Server className="h-4 w-4" />;
    case 'database':
      return <Database className="h-4 w-4" />;
    default:
      return <Cpu className="h-4 w-4" />;
  }
}

export function SkillsBento() {
  return (
    <section id="skills" className="py-14">
      <SectionHeading
        eyebrow="Tech Stack"
        title="Skills & Engineering Toolkit"
        description="Technologies, frameworks, and computer science fundamentals I use to take products from architecture to production."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SKILL_CATEGORIES.map((category, idx) => {
          const style = ACCENT_STYLES[category.accent];
          return (
            <BentoCard
              key={category.id}
              delay={idx * 0.05}
              spotlightColor={style.spotlight}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${style.iconBg}`}
                  >
                    {categoryIcon(category.id)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-muted">{category.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[#09090B] dark:text-[#FAFAFA] transition-colors ${style.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>
          );
        })}
      </div>

      {/* Subtle pause-on-hover horizontal tech marquee */}
      <div className="mt-6 marquee-wrapper relative overflow-hidden rounded-2xl bento-surface py-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white dark:from-[#111113] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white dark:from-[#111113] to-transparent"
        />
        <div className="marquee-track flex w-max animate-marquee items-center gap-3 px-4">
          {[...MARQUEE_TECH, ...MARQUEE_TECH].map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-muted whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/70" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
