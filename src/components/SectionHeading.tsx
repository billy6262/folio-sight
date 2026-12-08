interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}

export default function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-prose">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-surf-600 dark:text-surf-400">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-navy-600 dark:text-navy-300">{description}</p>
      )}
    </div>
  );
}
