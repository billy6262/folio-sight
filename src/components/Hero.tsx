import { Link } from "react-router-dom";
import { contactLinks, site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-200 dark:border-navy-800">
      {/* Ambient wash — decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-surf-100/60 via-transparent to-transparent dark:from-navy-900 dark:via-navy-950 dark:to-navy-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-surf-300/25 blur-3xl dark:bg-surf-700/20"
      />

      <div className="container-page relative py-20 sm:py-28">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-surf-300 bg-surf-50 px-3 py-1 text-xs font-medium text-surf-800 dark:border-surf-800 dark:bg-surf-950/60 dark:text-surf-300">
            <span className="h-1.5 w-1.5 rounded-full bg-surf-500" aria-hidden="true" />
            {site.statusLine}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl dark:text-white">
            {site.name}
          </h1>

          <p className="mt-4 text-xl font-medium text-surf-700 sm:text-2xl dark:text-surf-300">
            {site.tagline}
          </p>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-navy-600 sm:text-lg dark:text-navy-300">
            {site.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/#work"
              className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 dark:bg-surf-500 dark:text-navy-950 dark:hover:bg-surf-400"
            >
              See the work
            </Link>
            <Link
              to="/resume"
              className="rounded-lg border border-navy-300 px-5 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-400 hover:bg-navy-50 dark:border-navy-700 dark:text-navy-100 dark:hover:border-navy-600 dark:hover:bg-navy-900"
            >
              Résumé
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="text-sm text-navy-500 transition-colors hover:text-surf-600 dark:text-navy-400 dark:hover:text-surf-300"
                >
                  {link.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
