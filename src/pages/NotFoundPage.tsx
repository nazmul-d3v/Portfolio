import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { BentoCard } from '../components/ui/BentoCard';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-20">
      <BentoCard className="p-8 sm:p-12 text-center" hoverLift={false}>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-500">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-indigo-500">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
          Page Not Found
        </h1>
        <p className="mt-3 mx-auto max-w-md text-sm sm:text-base text-muted">
          The route you requested doesn&apos;t exist on this site. Let&apos;s get you back to the main portfolio grid.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-black/[0.1] dark:border-white/[0.12] px-5 py-2.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
          >
            <span>Explore Projects</span>
          </Link>
        </div>
      </BentoCard>
    </main>
  );
}
