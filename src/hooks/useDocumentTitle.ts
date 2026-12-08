import { useEffect } from "react";

const SUFFIX = "Andrew Dorchak";

/**
 * Sets the document title per route. There is no SSR here, so this is what
 * keeps browser tabs and bookmarks meaningful across the SPA.
 */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : `${SUFFIX} — Software Developer`;
  }, [title]);
}
