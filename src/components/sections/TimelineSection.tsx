import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeading } from '../ui/SectionHeading';
import { TIMELINE } from '../../data/timeline';

export function TimelineSection() {
  return (
    <section id="timeline" className="py-14">
      <SectionHeading
        eyebrow="Journey"
        title="Education & Engineering Experience"
        description="Academic foundation in Computer Science paired with hands-on full-stack product delivery."
      />

      <BentoCard className="p-6 sm:p-8" hoverLift={false}>
        <div className="relative pl-6 sm:pl-8 border-l border-black/[0.1] dark:border-white/[0.1] space-y-10">
          {TIMELINE.map((item) => (
            <div key={item.id} className="relative">
              {/* Glowing Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-indigo-500 ring-4 ring-white dark:ring-[#111113] shadow-[0_0_12px_rgba(99,102,241,0.75)]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    {item.type === 'Education' ? (
                      <GraduationCap className="h-3.5 w-3.5" />
                    ) : (
                      <Briefcase className="h-3.5 w-3.5" />
                    )}
                    {item.type}
                  </span>
                  {item.current && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active
                    </span>
                  )}
                </div>

                <span className="font-mono text-xs text-muted">
                  {item.period}
                </span>
              </div>

              <h3 className="mt-3 text-lg sm:text-xl font-bold text-[#09090B] dark:text-[#FAFAFA]">
                {item.title}
              </h3>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-indigo-600 dark:text-indigo-400">
                <span>{item.organization}</span>
                <span className="inline-flex items-center gap-1 text-xs font-normal text-muted">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </span>
              </div>

              <p className="mt-3 text-sm text-muted leading-relaxed max-w-3xl">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </BentoCard>
    </section>
  );
}
