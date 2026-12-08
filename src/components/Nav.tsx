import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, site } from "@/data/site";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/cn";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Any navigation closes the drawer, including hash jumps within a page.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-200/80 bg-white/85 backdrop-blur-md dark:border-navy-800/80 dark:bg-navy-950/85">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-navy-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold text-white transition-colors group-hover:bg-surf-600 dark:bg-surf-500 dark:text-navy-950">
            AD
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  "text-navy-600 hover:bg-navy-100 hover:text-navy-900",
                  "dark:text-navy-300 dark:hover:bg-navy-800 dark:hover:text-white",
                  isActive && link.to === "/resume" && "text-navy-900 dark:text-white",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={site.resumePath}
            download
            className="ml-2 rounded-lg bg-navy-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-700 dark:bg-surf-500 dark:text-navy-950 dark:hover:bg-surf-400"
          >
            Download PDF
          </a>
          <div className="ml-1">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg p-2 text-navy-600 transition-colors hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-navy-200 bg-white md:hidden dark:border-navy-800 dark:bg-navy-950"
        >
          <div className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-lg px-3 py-3 text-sm font-medium text-navy-700 hover:bg-navy-100 dark:text-navy-200 dark:hover:bg-navy-800"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.resumePath}
              download
              className="mt-2 rounded-lg bg-navy-900 px-3 py-3 text-center text-sm font-medium text-white dark:bg-surf-500 dark:text-navy-950"
            >
              Download PDF
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
