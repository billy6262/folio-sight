import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import SkillsGrid from "@/components/SkillsGrid";
import { CompactProjectCard, FeaturedProjectCard } from "@/components/ProjectCard";
import { flagshipProjects, secondaryProjects } from "@/data/projects";
import { contactLinks, site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function HomePage() {
  useDocumentTitle();

  return (
    <>
      <Hero />

      <section id="work" className="container-page py-20">
        <SectionHeading
          eyebrow="Selected work"
          title="Two applications, running in production"
          description="Both are live, self-hosted, and built end to end — data model through deployment. Each has a case study covering the problem, the architecture, and the parts I would do differently."
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {flagshipProjects.map((project) => (
            <FeaturedProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="more" className="container-page py-8 pb-20">
        <SectionHeading
          eyebrow="Also built"
          title="Embedded systems, algorithms, and infrastructure"
          description="Work that does not live at a URL: firmware on a CAN bus, a routing solver, and the homelab every one of these sites runs on."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project) => (
            <CompactProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="border-y border-navy-200 bg-navy-50/60 py-20 dark:border-navy-800 dark:bg-navy-900/30">
        <div className="container-page">
          <SectionHeading eyebrow="Toolkit" title="What I work with" />
          <SkillsGrid />
        </div>
      </section>

      <section id="contact" className="container-page py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk"
              description={site.statusLine}
            />
            <p className="max-w-prose text-base leading-relaxed text-navy-600 dark:text-navy-300">
              The fastest way to reach me is email. If you want the short version of everything on
              this site, the résumé is one page.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:andrew@amdorchak.top"
                className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 dark:bg-surf-500 dark:text-navy-950 dark:hover:bg-surf-400"
              >
                Send an email
              </a>
              <Link
                to="/resume"
                className="rounded-lg border border-navy-300 px-5 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50 dark:border-navy-700 dark:text-navy-100 dark:hover:bg-navy-900"
              >
                Read the résumé
              </Link>
            </div>
          </div>

          <ul className="surface divide-y divide-navy-100 dark:divide-navy-800">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="flex items-baseline justify-between gap-4 px-5 py-4 transition-colors hover:bg-navy-50 dark:hover:bg-navy-800/50"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-400 dark:text-navy-500">
                    {link.label}
                  </span>
                  <span className="truncate text-sm text-navy-800 dark:text-navy-200">{link.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
