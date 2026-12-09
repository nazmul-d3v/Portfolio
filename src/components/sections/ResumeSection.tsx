import { useState } from 'react';
import {
  Award,
  Briefcase,
  Download,
  Eye,
  Github,
  Globe,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeading } from '../ui/SectionHeading';
import { ResumeModal } from '../ui/ResumeModal';
import { RESUME_DATA } from '../../data/resume';

export function ResumeSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="resume" className="py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume & Credentials"
          description="Complete academic record, freelance engineering experience, technical stack, and certifications—formatted for quick review or PDF download."
        />
        <div className="flex items-center gap-2.5 self-start sm:self-end mb-8 md:mb-10">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bento-surface px-3.5 py-2 text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
          >
            <Eye className="h-3.5 w-3.5 text-indigo-500" />
            <span>Preview A4 CV</span>
          </button>
          <a
            href="/resume.pdf"
            download="Md_Nazmul_Islam_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* CV Header Card (Photo + Identity + Contact) */}
        <BentoCard className="lg:col-span-12 p-6 sm:p-8" hoverLift={false}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-indigo-500/30 bg-zinc-200 dark:bg-zinc-900 shadow-lg">
                <img
                  src={RESUME_DATA.photo}
                  alt={RESUME_DATA.fullName}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                  Curriculum Vitae
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
                  {RESUME_DATA.fullName}
                </h3>
                <p className="mt-0.5 text-sm sm:text-base font-medium text-indigo-600 dark:text-indigo-400">
                  {RESUME_DATA.headline}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                    {RESUME_DATA.address}
                  </span>
                  <a
                    href={`tel:${RESUME_DATA.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                  >
                    <Phone className="h-3.5 w-3.5 text-indigo-500" />
                    {RESUME_DATA.phone}
                  </a>
                  <a
                    href={`mailto:${RESUME_DATA.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                  >
                    <Mail className="h-3.5 w-3.5 text-indigo-500" />
                    {RESUME_DATA.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
              <a
                href={RESUME_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 text-blue-500" />
                <span>{RESUME_DATA.linkedinLabel}</span>
              </a>
              <a
                href={RESUME_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{RESUME_DATA.githubLabel}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-black/[0.07] dark:border-white/[0.07]">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Professional Summary
            </h4>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {RESUME_DATA.summary}
            </p>
          </div>
        </BentoCard>

        {/* Left Column: Experience, Education, Courses & Languages */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Work Experience */}
          <BentoCard className="p-6" hoverLift={false}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
                <Briefcase className="h-4 w-4" />
              </div>
              <h4 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Work Experience
              </h4>
            </div>

            {RESUME_DATA.experience.map((exp) => (
              <div key={exp.role}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      {exp.role}
                    </div>
                    <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {exp.company}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-muted leading-relaxed list-disc pl-4">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </BentoCard>

          {/* Education */}
          <BentoCard className="p-6" hoverLift={false}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-500">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h4 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Education
              </h4>
            </div>

            <div className="space-y-4">
              {RESUME_DATA.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-xs sm:text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      {edu.degree}
                    </h5>
                    <span className="shrink-0 font-mono text-[11px] text-muted">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-indigo-600 dark:text-indigo-400">
                    {edu.institution}
                  </p>
                  {edu.gpa && (
                    <span className="mt-2 inline-block rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {edu.gpa}
                    </span>
                  )}
                  {edu.coursework && (
                    <p className="mt-2 text-[11px] text-muted leading-relaxed">
                      <strong className="text-[#09090B] dark:text-[#FAFAFA]">Coursework:</strong>{' '}
                      {edu.coursework}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Courses & Languages */}
          <BentoCard className="p-6" hoverLift={false}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-500">
                <Award className="h-4 w-4" />
              </div>
              <h4 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Courses &amp; Training
              </h4>
            </div>
            <ul className="space-y-1.5 text-xs text-muted list-disc pl-4">
              {RESUME_DATA.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-black/[0.07] dark:border-white/[0.07]">
              <div className="flex items-center gap-2 mb-2.5">
                <Languages className="h-4 w-4 text-emerald-500" />
                <h4 className="text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                  Languages
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME_DATA.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-2.5 py-1 text-xs"
                  >
                    <Globe className="h-3 w-3 text-indigo-500" />
                    <strong className="text-[#09090B] dark:text-[#FAFAFA]">{lang.name}:</strong>
                    <span className="text-muted">{lang.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Right Column: Technical Skills Matrix + Key CV Projects */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <BentoCard className="p-6" hoverLift={false}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                <Sparkles className="h-4 w-4" />
              </div>
              <h4 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Technical Skills Matrix
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RESUME_DATA.skills.map((group) => (
                <div
                  key={group.label}
                  className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.02] p-3.5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                    {group.label}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-black/[0.07] dark:border-white/[0.07] bg-white dark:bg-[#111113] px-2 py-0.5 font-mono text-[11px] text-[#09090B] dark:text-[#FAFAFA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard className="p-6 flex-1" hoverLift={false}>
            <h4 className="text-base font-bold text-[#09090B] dark:text-[#FAFAFA] mb-4">
              Selected CV Projects
            </h4>
            <div className="space-y-4">
              {RESUME_DATA.projects.map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.02] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-sm font-bold text-[#09090B] dark:text-[#FAFAFA]">
                      {proj.title}
                    </h5>
                    <span className="shrink-0 font-mono text-[11px] text-muted">
                      {proj.year}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-indigo-600 dark:text-indigo-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-2.5 space-y-1 text-xs text-muted leading-relaxed list-disc pl-4">
                    {proj.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </div>

      <ResumeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
