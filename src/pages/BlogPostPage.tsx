import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Calendar, Check, Clock, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { BentoCard } from '../components/ui/BentoCard';
import { BLOG_POSTS } from '../data/posts';
import { PROFILE } from '../data/profile';

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children ?? '').replace(/\n$/, '');
  const isBlock = Boolean(className) || codeText.includes('\n');
  const language = className?.replace('language-', '') || 'code';

  if (!isBlock) {
    return (
      <code className="rounded-md bg-black/[0.06] dark:bg-white/[0.08] px-1.5 py-0.5 font-mono text-[0.85em] text-indigo-600 dark:text-indigo-300 before:content-none after:content-none">
        {children}
      </code>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      toast.success('Code copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Failed to copy code');
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-[#0d0d10] text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:bg-white/[0.1] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed m-0 bg-transparent">
        <code className={className}>{codeText}</code>
      </pre>
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [slug]);

  if (!post) {
    return (
      <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-20">
        <BentoCard className="p-8 sm:p-10 text-center" hoverLift={false}>
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-500">
            Article Not Found
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#09090B] dark:text-[#FAFAFA]">
            This post doesn&apos;t exist
          </h1>
          <p className="mt-2 text-sm text-muted">
            The article you&apos;re looking for may have moved or been renamed.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/blog"
              className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-colors"
            >
              Browse All Articles
            </Link>
            <Link
              to="/"
              className="rounded-xl border border-black/[0.1] dark:border-white/[0.1] px-4 py-2 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]"
            >
              Back to Portfolio
            </Link>
          </div>
        </BentoCard>
      </main>
    );
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-400 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-28 pb-14">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bento-surface px-3.5 py-2 text-xs font-medium text-muted hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            to="/blog"
            className="font-mono text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            All Articles &rarr;
          </Link>
        </div>

        <BentoCard className="p-6 sm:p-10" hoverLift={false}>
          {/* Article Meta Header */}
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-indigo-500" />
              {post.date}
            </span>
            <span>&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-indigo-500" />
              {post.readTime}
            </span>
            <span>&middot;</span>
            <span>{PROFILE.name}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Markdown Body */}
          <article className="mt-7 prose prose-zinc dark:prose-invert max-w-none prose-headings:tracking-tight prose-headings:font-bold prose-a:text-indigo-500 prose-pre:p-0 prose-pre:bg-transparent prose-blockquote:border-indigo-500">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ className, children }) {
                  return <CodeBlock className={className}>{children}</CodeBlock>;
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </article>

          <div className="mt-10 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-muted">
              Written by <strong className="text-[#09090B] dark:text-[#FAFAFA]">{PROFILE.name}</strong> ({PROFILE.username})
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-colors self-start sm:self-auto"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </BentoCard>
      </main>
    </>
  );
}
