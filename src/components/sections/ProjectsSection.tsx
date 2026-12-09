import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import {
  CPP_DSA_ARCHIVE,
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../../data/projects';

function getDisplayHost(project: Project): string {
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).hostname;
    } catch {
      return project.liveUrl;
    }
  }
  return `github.com/nazmul-d3v/${project.id}`;
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-14">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 md:mb-10">
        <div className="flex flex-col gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            Selected Work ({PROJECTS.length} Projects)
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
            GitHub &amp; Deployed Projects
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-muted leading-relaxed">
            Full-stack platforms, AI utilities, e-commerce storefronts, frontend experiences, and C++ systems from my GitHub.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl bento-surface p-1.5 self-start lg:self-auto"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-xl bg-indigo-600"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Projects Grid */}
      <motion.div
        layout={!shouldReduceMotion}
        className="grid grid-cols-1 md:grid-cols-12 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide = activeCategory === 'All' && project.featured;
            const colSpanClass = isFeaturedWide
              ? 'md:col-span-6 lg:col-span-6'
              : 'md:col-span-6 lg:col-span-4';

            return (
              <motion.div
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.02, 0.2) }}
                className={colSpanClass}
              >
                <BentoCard className="h-full p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    {/* Styled Browser Mockup Preview Frame */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      className={`relative overflow-hidden rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-gradient-to-br ${project.gradient} p-4 cursor-pointer group/preview ${
                        isFeaturedWide ? 'h-44 sm:h-48' : 'h-36 sm:h-40'
                      }`}
                    >
                      <div className="flex items-center justify-between rounded-lg bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-sm border border-black/[0.06] dark:border-white/[0.08] px-3 py-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="truncate font-mono text-[10px] text-muted px-2">
                          {getDisplayHost(project)}
                        </span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-muted group-hover/preview:text-indigo-500 transition-colors" />
                      </div>

                      <div className="mt-4 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-20 rounded-full bg-black/10 dark:bg-white/15" />
                          <span className="h-2.5 w-10 rounded-full bg-indigo-500/30" />
                        </div>
                        <div className="grid grid-cols-3 gap-2 mt-1">
                          <div className="h-12 rounded-lg bg-white/50 dark:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.06]" />
                          <div className="h-12 rounded-lg bg-white/50 dark:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.06]" />
                          <div className="h-12 rounded-lg bg-white/50 dark:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.06]" />
                        </div>
                      </div>

                      {project.featured && (
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#09090B]/85 dark:bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white dark:text-[#09090B]">
                          Featured
                        </span>
                      )}
                    </div>

                    {/* Meta & Title */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm text-muted line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Tech Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, isFeaturedWide ? 6 : 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {project.liveUrl ? (
                        <>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090B] dark:bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#FAFAFA] dark:text-[#09090B] hover:opacity-90 transition-opacity"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub`}
                            className="inline-flex items-center gap-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Code</span>
                          </a>
                        </>
                      ) : (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#09090B] dark:bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#FAFAFA] dark:text-[#09090B] hover:opacity-90 transition-opacity"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>View on GitHub</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </button>
                  </div>
                </BentoCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* C++ DSA & OOP Practice Repositories Archive */}
      <BentoCard className="mt-6 p-6" hoverLift={false}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-500">
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#09090B] dark:text-[#FAFAFA]">
                C++ Data Structures &amp; OOP Lab Archive ({CPP_DSA_ARCHIVE.length} Repos)
              </h3>
              <p className="text-xs text-muted">
                Core CS implementations—Trees, BSTs, Inheritance, Constructors, and Competitive Programming
              </p>
            </div>
          </div>
          <a
            href="https://github.com/nazmul-d3v?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-indigo-600 dark:text-indigo-400 hover:underline self-start sm:self-auto"
          >
            <span>All GitHub Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CPP_DSA_ARCHIVE.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/repo flex items-center justify-between gap-2 rounded-xl border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] px-3 py-2.5 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all"
            >
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-semibold text-[#09090B] dark:text-[#FAFAFA] group-hover/repo:text-indigo-600 dark:group-hover/repo:text-indigo-400">
                  {repo.name}
                </div>
                <div className="truncate text-[11px] text-muted">{repo.topic}</div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover/repo:text-indigo-500" />
            </a>
          ))}
        </div>
      </BentoCard>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bento-surface bg-white dark:bg-[#111113] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {selectedProject.category}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {selectedProject.year}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold text-[#09090B] dark:text-[#FAFAFA]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] dark:border-white/[0.08] text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-rose-500">
                    Problem
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-500">
                    Solution
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Key Features
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#09090B] dark:text-[#FAFAFA]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-500 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-[#09090B] dark:text-[#FAFAFA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Visit Live App</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    selectedProject.liveUrl
                      ? 'border border-black/[0.1] dark:border-white/[0.12] text-[#09090B] dark:text-[#FAFAFA] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
