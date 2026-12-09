import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Quote,
  Sparkles,
  Terminal,
  Twitter,
} from 'lucide-react';
import { toast } from 'sonner';
import { BentoCard } from '../ui/BentoCard';
import { ResumeModal } from '../ui/ResumeModal';
import { PROFILE } from '../../data/profile';

function useDhakaClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const timeString = new Intl.DateTimeFormat('en-US', {
    timeZone: PROFILE.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const dateString = new Intl.DateTimeFormat('en-US', {
    timeZone: PROFILE.timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(now);

  return { timeString, dateString };
}

export function HeroBento() {
  const { timeString, dateString } = useDhakaClock();
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success('Email copied to clipboard', {
        description: PROFILE.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email', {
        description: `Reach me directly at ${PROFILE.email}`,
      });
    }
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialIcon = (key: 'github' | 'linkedin' | 'x') => {
    if (key === 'github') return <Github className="h-4 w-4" />;
    if (key === 'linkedin') return <Linkedin className="h-4 w-4" />;
    return <Twitter className="h-4 w-4" />;
  };

  return (
    <section id="about" className="pt-28 sm:pt-32 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Card 1 (Col-span 8) — Intro & CTA */}
        <BentoCard className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between" delay={0}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
              <span className="block mt-1.5 text-xl sm:text-2xl lg:text-[26px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                {PROFILE.role}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
              {PROFILE.bio}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="/resume.pdf"
              download="Md_Nazmul_Islam_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-black/[0.03] dark:bg-white/[0.04] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] px-4 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] transition-colors"
            >
              <Download className="h-4 w-4 text-indigo-500" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview CV</span>
            </button>
          </div>
        </BentoCard>

        {/* Card 2 (Col-span 4) — Avatar & Identity */}
        <BentoCard
          className="md:col-span-4 p-6 flex flex-col justify-between"
          delay={0.05}
          spotlightColor="rgba(59, 130, 246, 0.14)"
        >
          <div className="flex items-start justify-between gap-3">
            {/* Profile Portrait */}
            <div className="relative h-20 w-20 shrink-0">
              <div className="h-full w-full overflow-hidden rounded-2xl border border-indigo-500/30 bg-zinc-200 dark:bg-zinc-900 shadow-md">
                <img
                  src="/avatar.jpg"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span
                title="Active Builder"
                className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-white dark:ring-[#111113]"
              >
                <Code2 className="h-3 w-3 text-white" />
              </span>
            </div>

            <span className="rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted">
              @{PROFILE.username}
            </span>
          </div>

          <div className="mt-5">
            <h2 className="text-lg font-bold text-[#09090B] dark:text-[#FAFAFA]">
              {PROFILE.name}
            </h2>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {PROFILE.shortRole}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
              <span>{PROFILE.education}</span>
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap gap-1.5">
            {['React', 'TypeScript', 'ASP.NET', 'System Design'].map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-black/[0.04] dark:bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* Card 3 (Col-span 4) — Dhaka Live Clock */}
        <BentoCard
          className="md:col-span-4 p-6 flex flex-col justify-between bg-grid-pattern"
          delay={0.1}
          spotlightColor="rgba(16, 185, 129, 0.14)"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
              <MapPin className="h-3.5 w-3.5 text-emerald-500" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              {PROFILE.timezoneLabel}
            </span>
          </div>

          <div className="my-5">
            <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA] tabular-nums">
              {timeString}
            </div>
            <div className="mt-1 font-mono text-xs text-muted">
              {dateString} &middot; {PROFILE.timezone}
            </div>
          </div>

          {/* Minimal dot-map coordinate accent */}
          <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/[0.06] font-mono text-[11px] text-muted">
            <span>23.8103&deg; N, 90.4125&deg; E</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </span>
          </div>
        </BentoCard>

        {/* Card 4 (Col-span 4) — Connect & Copy Email */}
        <BentoCard className="md:col-span-4 p-6 flex flex-col justify-between" delay={0.15}>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Connect
            </span>
            <h3 className="mt-1 text-base font-semibold text-[#09090B] dark:text-[#FAFAFA]">
              Let&apos;s build something together
            </h3>
          </div>

          <div className="my-4 grid grid-cols-3 gap-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] py-3 px-2 text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all"
              >
                {socialIcon(social.key)}
                <span>{social.key === 'x' ? 'X' : social.label}</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex w-full items-center justify-between gap-2 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] hover:border-indigo-500/40 px-3.5 py-2.5 text-xs transition-colors"
          >
            <span className="truncate font-mono text-[#09090B] dark:text-[#FAFAFA]">
              {PROFILE.email}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </span>
          </button>
        </BentoCard>

        {/* Card 5 (Col-span 4) — Quick Stats & Focus */}
        <BentoCard className="md:col-span-4 p-6 flex flex-col justify-between" delay={0.2}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Metrics &amp; Focus
            </span>
            <Terminal className="h-4 w-4 text-indigo-500" />
          </div>

          <div className="my-4 grid grid-cols-3 gap-2">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.02] p-2.5"
              >
                <div className="font-mono text-lg font-bold text-[#09090B] dark:text-[#FAFAFA]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium leading-tight text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06]">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted mb-2">
              <Sparkles className="h-3 w-3 text-indigo-500" />
              <span>Currently exploring</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE.currentFocus.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </BentoCard>

        {/* Card 6 (Col-span 12) — About Me & Quote */}
        <BentoCard className="md:col-span-12 p-6 sm:p-8" delay={0.25}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Engineering Philosophy
              </span>
              <h2 className="mt-1.5 text-lg sm:text-xl font-bold text-[#09090B] dark:text-[#FAFAFA]">
                Building purposeful software from the ground up
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                {PROFILE.philosophy}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] p-5">
              <Quote className="h-5 w-5 text-indigo-500 mb-2" />
              <blockquote className="text-sm sm:text-base font-medium italic text-[#09090B] dark:text-[#FAFAFA] leading-relaxed">
                &ldquo;{PROFILE.quote}&rdquo;
              </blockquote>
              <p className="mt-2.5 font-mono text-[11px] text-muted">
                — {PROFILE.quoteAuthor}
              </p>
            </div>
          </div>
        </BentoCard>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
