import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', hash: 'about' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Timeline', hash: 'timeline' },
  { label: 'CV', hash: 'resume' },
  { label: 'Blog', hash: 'blog' },
  { label: 'Contact', hash: 'contact' },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }
    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="mx-auto max-w-5xl">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full px-3 sm:px-4 py-2 backdrop-blur-md transition-all duration-300 border ${
            scrolled
              ? 'bg-white/85 dark:bg-[#111113]/85 border-black/[0.1] dark:border-white/[0.12] shadow-lg shadow-black/[0.04] dark:shadow-black/30'
              : 'bg-white/70 dark:bg-[#111113]/70 border-black/[0.08] dark:border-white/[0.08]'
          }`}
        >
          {/* Brand Monogram */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
              }
            }}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] dark:bg-white/[0.08] border border-black/10 dark:border-white/10 font-mono text-xs font-semibold text-white group-hover:border-indigo-500/50 transition-colors">
              &lt;N/&gt;
            </span>
            <span className="hidden sm:inline text-sm font-semibold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
              nazmul<span className="text-indigo-500">.</span>dev
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.hash}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.hash)}
                  className="px-3 py-1.5 rounded-full text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-[#FAFAFA] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] text-[#09090B] dark:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>

            <a
              href="/resume.pdf"
              download="Md_Nazmul_Islam_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#09090B] dark:bg-[#FAFAFA] px-3.5 py-2 text-xs font-semibold text-[#FAFAFA] dark:text-[#09090B] hover:opacity-90 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] text-[#09090B] dark:text-[#FAFAFA]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Slide-Down Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="mt-2 md:hidden rounded-2xl bento-surface backdrop-blur-xl bg-white/95 dark:bg-[#111113]/95 p-3 shadow-xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.hash}
                    type="button"
                    onClick={() => handleNavClick(item.hash)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-muted">#{item.hash}</span>
                  </button>
                ))}
                <div className="mt-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                  <a
                    href="/resume.pdf"
                    download="Md_Nazmul_Islam_Resume.pdf"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#09090B] dark:bg-[#FAFAFA] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] dark:text-[#09090B]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
