import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import TechBadge from "@/components/TechBadge";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import ExternalLinkIcon from "@/components/icons/ExternalLinkIcon";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useDocumentTitle(project?.name);

  if (!project) return <Navigate to="/404" replace />;

  return (
    <article className="container-page py-14">
      <Link
        to="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-navy-500 transition-colors hover:text-surf-600 dark:text-navy-400 dark:hover:text-surf-300"
      >
        <span aria-hidden="true">←</span> All work
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
            {project.name}
          </h1>
          {project.period && (
            <span className="text-sm text-navy-400 dark:text-navy-500">{project.period}</span>
          )}
        </div>

        <p className="mt-3 text-lg font-medium text-surf-700 dark:text-surf-300">{project.tagline}</p>
        <p className="mt-5 text-base leading-relaxed text-navy-600 dark:text-navy-300">
          {project.summary}
        </p>

        {project.links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-300 px-4 py-2 text-sm font-medium text-navy-800 transition-colors hover:border-surf-500 hover:text-surf-700 dark:border-navy-700 dark:text-navy-100 dark:hover:border-surf-600 dark:hover:text-surf-300"
                >
                  {link.label}
                  <ExternalLinkIcon />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.note && (
        <aside className="mt-10 max-w-3xl rounded-xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
          <h2 className="text-sm font-semibold text-amber-900 dark:text-amber-200">
            Current status
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-900/85 dark:text-amber-200/80">
            {project.note}
          </p>
        </aside>
      )}

      {project.sections?.map((section) => (
        <section key={section.heading} className="mt-14 max-w-prose">
          <h2 className="text-xl font-bold tracking-tight text-navy-900 dark:text-white">
            {section.heading}
          </h2>
          {section.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="mt-4 text-base leading-relaxed text-navy-600 dark:text-navy-300"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Engineering notes
        </h2>
        <ul className="mt-5 grid max-w-4xl gap-3">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="surface relative p-4 pl-11 text-sm leading-relaxed text-navy-600 dark:text-navy-300"
            >
              <span
                aria-hidden="true"
                className="absolute left-4 top-[1.15rem] h-1.5 w-1.5 rounded-full bg-surf-500"
              />
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight text-navy-900 dark:text-white">Stack</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.tech.map((group) => (
            <div key={group.label} className="surface p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-500 dark:text-navy-400">
                {group.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <TechBadge>{item}</TechBadge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
            Screenshots
          </h2>
          <ScreenshotGallery screenshots={project.screenshots} />
        </section>
      )}
    </article>
  );
}
