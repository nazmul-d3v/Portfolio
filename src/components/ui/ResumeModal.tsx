import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESUME_DATA } from '../../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'sheet' | 'pdf'>('sheet');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bento-surface bg-white dark:bg-[#111113] shadow-2xl"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] dark:border-white/[0.08] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-indigo-500" />
                  <span className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                    Md_Nazmul_Islam_Resume.pdf
                  </span>
                </div>

                <div className="hidden sm:flex items-center rounded-lg border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode('sheet')}
                    className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                      viewMode === 'sheet'
                        ? 'bg-indigo-600 text-white'
                        : 'text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    CV Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                      viewMode === 'pdf'
                        ? 'bg-indigo-600 text-white'
                        : 'text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    PDF Viewer
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-white/[0.08] px-3 py-1.5 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF Tab</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Md_Nazmul_Islam_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-black/[0.08] dark:border-white/[0.08] text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            {viewMode === 'pdf' ? (
              <div className="flex-1 bg-zinc-100 dark:bg-zinc-950">
                <iframe
                  src="/resume.pdf"
                  title="Md. Nazmul Islam Resume PDF"
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto bg-zinc-100 dark:bg-zinc-950 p-4 sm:p-8">
                {/* Crisp A4 Paper CV Sheet */}
                <div className="mx-auto max-w-[780px] rounded-2xl bg-white text-zinc-900 shadow-xl border border-zinc-200 p-6 sm:p-10 space-y-6">
                  {/* Header with Photo */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-indigo-600/80">
                    <div>
                      <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
                        {RESUME_DATA.fullName}
                      </h2>
                      <p className="text-sm font-semibold text-indigo-600 mt-0.5">
                        {RESUME_DATA.headline}
                      </p>
                      <p className="text-xs text-zinc-600 mt-2">
                        {RESUME_DATA.address} &middot; {RESUME_DATA.phone}
                      </p>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        {RESUME_DATA.email} &middot; {RESUME_DATA.linkedinLabel} &middot;{' '}
                        {RESUME_DATA.githubLabel}
                      </p>
                    </div>
                    <img
                      src={RESUME_DATA.photo}
                      alt={RESUME_DATA.fullName}
                      className="h-24 w-24 shrink-0 rounded-xl object-cover object-top border border-zinc-300 shadow-sm"
                    />
                  </div>

                  {/* Summary */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                      Professional Summary
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                      {RESUME_DATA.summary}
                    </p>
                  </div>

                  {/* Work Experience */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                      Work Experience
                    </h3>
                    {RESUME_DATA.experience.map((exp) => (
                      <div key={exp.role} className="mt-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-zinc-900">
                            {exp.role} — <span className="text-zinc-600 font-medium">{exp.company}</span>
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500">{exp.period}</span>
                        </div>
                        <ul className="mt-1.5 space-y-1 text-xs text-zinc-700 list-disc pl-4">
                          {exp.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Education */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                      Education
                    </h3>
                    <div className="mt-2.5 space-y-2.5">
                      {RESUME_DATA.education.map((edu) => (
                        <div key={edu.degree} className="text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-zinc-900">{edu.degree}</span>
                            <span className="font-mono text-[11px] text-zinc-500">{edu.period}</span>
                          </div>
                          <div className="text-zinc-600">
                            {edu.institution}
                            {edu.gpa ? ` · ${edu.gpa}` : ''}
                          </div>
                          {edu.coursework && (
                            <div className="mt-0.5 text-[11px] text-zinc-600">
                              <strong>Relevant Coursework:</strong> {edu.coursework}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Skills */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                      Technical Skills
                    </h3>
                    <div className="mt-2 space-y-1 text-xs text-zinc-700">
                      {RESUME_DATA.skills.map((group) => (
                        <p key={group.label}>
                          <strong className="text-zinc-900">{group.label}:</strong>{' '}
                          {group.items.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                      Projects
                    </h3>
                    <div className="mt-2.5 space-y-3">
                      {RESUME_DATA.projects.map((proj) => (
                        <div key={proj.title} className="text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-zinc-900">{proj.title}</span>
                            <span className="font-mono text-[11px] text-zinc-500">{proj.year}</span>
                          </div>
                          <div className="font-mono text-[10px] text-indigo-600">
                            {proj.stack.join(' · ')}
                          </div>
                          <ul className="mt-1 space-y-0.5 text-zinc-700 list-disc pl-4">
                            {proj.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Courses & Languages */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                        Courses &amp; Training
                      </h3>
                      <ul className="mt-2 space-y-0.5 text-[11px] text-zinc-700 list-disc pl-4">
                        {RESUME_DATA.courses.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-600 border-b border-zinc-200 pb-1">
                        Languages
                      </h3>
                      <div className="mt-2 space-y-1 text-xs text-zinc-700">
                        {RESUME_DATA.languages.map((l) => (
                          <div key={l.name}>
                            <strong className="text-zinc-900">{l.name}:</strong> {l.level}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
