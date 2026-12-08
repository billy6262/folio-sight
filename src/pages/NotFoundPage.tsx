import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-sm text-surf-600 dark:text-surf-400">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
        Nothing at this address
      </h1>
      <p className="mt-4 max-w-prose text-base text-navy-600 dark:text-navy-300">
        The page you were after does not exist. It may have been renamed, or the link may be wrong.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 dark:bg-surf-500 dark:text-navy-950 dark:hover:bg-surf-400"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
