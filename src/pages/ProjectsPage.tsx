import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProjectsSection } from '../components/sections/ProjectsSection';

export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-24">
      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bento-surface px-3.5 py-2 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
      <ProjectsSection />
    </main>
  );
}
