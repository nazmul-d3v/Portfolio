import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const QUICK_LINKS = [
  { label: 'About', hash: 'about' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Timeline', hash: 'timeline' },
  { label: 'Blog', hash: 'blog' },
  { label: 'Contact', hash: 'contact' },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (hash: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const el = document.getElementById(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-black/[0.08] dark:border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-semibold text-sm text-[#09090B] dark:text-[#FAFAFA]"
            >
              <span className="font-mono text-indigo-500">&lt;N/&gt;</span>
              <span>{PROFILE.name}</span>
              <span className="font-mono text-xs text-muted">({PROFILE.username})</span>
            </Link>
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {QUICK_LINKS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleLink(item.hash)}
                className="text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl bento-surface text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl bento-surface text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials[2].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="flex h-9 w-9 items-center justify-center rounded-xl bento-surface text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-xl bento-surface px-3 text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
