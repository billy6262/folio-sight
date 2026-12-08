import { Link } from "react-router-dom";
import type { Project } from "@/types";
import TechBadge from "@/components/TechBadge";
import ExternalLinkIcon from "@/components/icons/ExternalLinkIcon";

interface ProjectCardProps {
  project: Project;
}

/** Large card for the two flagship projects — links through to a case study. */
export function FeaturedProjectCard({ project }: ProjectCardProps) {
  const cover = project.screenshots?.[0];
  const live = project.links.find((l) => l.kind === "live");

  return (
    <article className="surface group relative flex flex-col overflow-hidden transition-colors hover:border-surf-400 focus-within:border-surf-400 dark:hover:border-surf-700 dark:focus-within:border-surf-700">
      {cover ? (
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full border-b border-navy-200 object-cover object-top dark:border-navy-800"
        />
      ) : (
        // No screenshot yet — a decorative swell rather than a broken-image gap.
        <div
          aria-hidden="true"
          className="relative aspect-[16/10] w-full overflow-hidden border-b border-navy-200 bg-gradient-to-br from-navy-100 via-white to-surf-100 dark:border-navy-800 dark:from-navy-900 dark:via-navy-900 dark:to-navy-800"
        >
          <svg
            className="absolute inset-x-0 bottom-0 h-2/3 w-full text-surf-500/25 dark:text-surf-400/15"
            viewBox="0 0 400 160"
            preserveAspectRatio="none"
            fill="none"
          >
            <path d="M0 96c50 0 50-34 100-34s50 34 100 34 50-34 100-34 50 34 100 34v64H0z" fill="currentColor" />
            <path d="M0 124c50 0 50-28 100-28s50 28 100 28 50-28 100-28 50 28 100 28v36H0z" fill="currentColor" opacity="0.6" />
          </svg>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-navy-900 dark:text-white">
            {project.name}
          </h3>
          {project.period && (
            <span className="shrink-0 text-xs text-navy-400 dark:text-navy-500">{project.period}</span>
          )}
        </div>

        {project.domain && (
          <p className="mt-1 font-mono text-xs text-surf-700 dark:text-surf-400">{project.domain}</p>
        )}

        <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
          {project.summary}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.badges.map((badge) => (
            <li key={badge}>
              <TechBadge>{badge}</TechBadge>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-navy-100 pt-5 dark:border-navy-800">
          {/*
            The ::after overlay stretches this link across the whole card, so a click
            anywhere on the card opens the case study. It resolves against the article
            (the nearest positioned ancestor), so this link itself must stay static.
            Screen readers and keyboard users still get one link with real text.
          */}
          <Link
            to={`/projects/${project.slug}`}
            className="text-sm font-semibold text-navy-900 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-surf-600 dark:text-white dark:hover:text-surf-300"
          >
            Read the case study
            <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
          {live && (
            // Lifted above the overlay above so it stays independently clickable.
            <a
              href={live.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-sm text-navy-500 transition-colors hover:text-surf-600 dark:text-navy-400 dark:hover:text-surf-300"
            >
              Visit live site
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** Compact card for secondary work — no case-study page behind it. */
export function CompactProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="surface flex flex-col p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold text-navy-900 dark:text-white">{project.name}</h3>
        {project.period && (
          <span className="shrink-0 text-xs text-navy-400 dark:text-navy-500">{project.period}</span>
        )}
      </div>

      <p className="mt-1.5 text-sm font-medium text-surf-700 dark:text-surf-400">{project.tagline}</p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
        {project.summary}
      </p>

      <ul className="mt-4 space-y-2">
        {project.highlights.slice(0, 2).map((highlight) => (
          <li
            key={highlight}
            className="relative pl-4 text-xs leading-relaxed text-navy-500 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-surf-500 dark:text-navy-400"
          >
            {highlight}
          </li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.badges.map((badge) => (
          <li key={badge}>
            <TechBadge>{badge}</TechBadge>
          </li>
        ))}
      </ul>
    </article>
  );
}
