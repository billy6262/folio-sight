import { experience } from "@/data/resume";

export default function ExperienceTimeline() {
  return (
    <ol className="relative space-y-10 border-l border-navy-200 pl-6 dark:border-navy-800">
      {experience.map((job) => (
        <li key={`${job.organization}-${job.period}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[1.905rem] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-surf-500 dark:border-navy-950"
          />

          <p className="text-xs font-medium uppercase tracking-[0.12em] text-navy-400 dark:text-navy-500">
            {job.period}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold text-navy-900 dark:text-white">{job.role}</h3>
          <p className="text-sm font-medium text-surf-700 dark:text-surf-400">{job.organization}</p>

          <ul className="mt-4 space-y-2.5">
            {job.bullets.map((bullet) => (
              <li
                key={bullet}
                className="relative pl-5 text-sm leading-relaxed text-navy-600 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-navy-300 dark:text-navy-300 dark:before:bg-navy-600"
              >
                {bullet}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
