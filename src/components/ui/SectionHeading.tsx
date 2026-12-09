interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-10 flex flex-col gap-2">
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
        {eyebrow}
      </span>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#09090B] dark:text-[#FAFAFA]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
