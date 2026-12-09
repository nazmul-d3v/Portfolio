import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock } from 'lucide-react';
import { BentoCard } from '../components/ui/BentoCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { BLOG_POSTS } from '../data/posts';

export function BlogListPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 pb-12">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bento-surface px-3.5 py-2 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      <SectionHeading
        eyebrow="All Articles"
        title="Engineering Blog"
        description="Deep dives into React UI architecture, deploying real-world applications, and full-stack software engineering."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BLOG_POSTS.map((post, idx) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="block h-full">
            <BentoCard
              delay={idx * 0.05}
              className="h-full p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-bold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read</span>
                </span>
              </div>
            </BentoCard>
          </Link>
        ))}
      </div>
    </main>
  );
}
