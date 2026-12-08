import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import { certifications, education, leadership, summary } from "@/data/resume";
import { contactLinks, site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function ResumePage() {
  useDocumentTitle("Résumé");

  return (
    <div className="container-page py-14">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          Résumé
        </h1>
        <p className="mt-2 text-sm text-navy-500 dark:text-navy-400">
          {site.name} · {site.location}
        </p>

        <p className="mt-6 text-base leading-relaxed text-navy-600 dark:text-navy-300">{summary}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={site.resumePath}
            download
            className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 dark:bg-surf-500 dark:text-navy-950 dark:hover:bg-surf-400"
          >
            Download PDF
          </a>
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="text-sm text-navy-500 transition-colors hover:text-surf-600 dark:text-navy-400 dark:hover:text-surf-300"
            >
              {link.value}
            </a>
          ))}
        </div>
      </header>

      <section className="mt-16">
        <h2 className="mb-8 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Experience
        </h2>
        <ExperienceTimeline />
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Education
        </h2>
        {education.map((entry) => (
          <div key={entry.institution} className="surface max-w-3xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-base font-semibold text-navy-900 dark:text-white">
                {entry.credential}
              </h3>
              <span className="text-xs text-navy-400 dark:text-navy-500">{entry.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-surf-700 dark:text-surf-400">
              {entry.institution}
            </p>
            <ul className="mt-4 space-y-1.5">
              {entry.coursework.map((course) => (
                <li key={course} className="text-sm text-navy-600 dark:text-navy-300">
                  {course}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Certifications &amp; clearance
        </h2>
        <ul className="grid max-w-4xl gap-3 sm:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.name} className="surface flex items-baseline justify-between gap-4 p-4">
              <span className="text-sm text-navy-800 dark:text-navy-100">
                {cert.name}
                {cert.issuer && (
                  <span className="text-navy-400 dark:text-navy-500"> ({cert.issuer})</span>
                )}
              </span>
              <span className="shrink-0 text-xs text-navy-400 dark:text-navy-500">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Skills
        </h2>
        <SkillsGrid />
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-xl font-bold tracking-tight text-navy-900 dark:text-white">
          Leadership
        </h2>
        <ul className="grid max-w-4xl gap-4 sm:grid-cols-2">
          {leadership.map((item) => (
            <li key={item.title} className="surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-navy-900 dark:text-white">{item.title}</h3>
                <span className="text-xs text-navy-400 dark:text-navy-500">{item.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
