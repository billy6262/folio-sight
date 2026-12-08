import { skillGroups } from "@/data/resume";
import TechBadge from "@/components/TechBadge";

export default function SkillsGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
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
  );
}
