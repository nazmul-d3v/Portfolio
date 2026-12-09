import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeading } from '../ui/SectionHeading';
import { BLOG_POSTS } from '../../data/posts';

export function BlogSection() {
  return (
    <section id="blog" className="py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
        <SectionHeading
          eyebrow="Writing"
          title="Engineering Notes & Articles"
          description="Thoughts on UI craft, deploying full-stack projects, and bridging computer science fundamentals with production software."
        />
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 self-start sm:self-end mb-8 md:mb-10 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
        >
          <span>All Articles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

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

                <h3 className="mt-3 text-lg font-bold text-[#09090B] dark:text-[#FAFAFA] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="mt-2.5 text-sm text-muted line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read</span>
                </span>
              </div>
            </BentoCard>
          </Link>
        ))}
      </div>
    </section>
  );
}
