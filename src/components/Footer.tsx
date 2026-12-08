import { contactLinks, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-navy-200 py-10 dark:border-navy-800">
      <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-navy-900 dark:text-white">{site.name}</p>
          <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
            {site.role} · {site.location}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="text-sm text-navy-600 transition-colors hover:text-surf-600 dark:text-navy-300 dark:hover:text-surf-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page mt-8 border-t border-navy-100 pt-6 dark:border-navy-800/60">
        <p className="text-xs text-navy-400 dark:text-navy-500">
          Built with React, TypeScript, and Tailwind. Served as static files from a Raspberry Pi
          running Apache2 — the same host behind orca.{site.domain} and cook.{site.domain}.
        </p>
      </div>
    </footer>
  );
}
