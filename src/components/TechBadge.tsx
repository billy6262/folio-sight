import { cn } from "@/lib/cn";

interface TechBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function TechBadge({ children, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        "border-navy-200 bg-navy-50 text-navy-700",
        "dark:border-navy-700 dark:bg-navy-800/70 dark:text-navy-200",
        className,
      )}
    >
      {children}
    </span>
  );
}
