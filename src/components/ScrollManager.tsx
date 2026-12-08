import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * React Router keeps the scroll position across navigations. This restores the
 * expected behaviour: jump to the top on a new page, or to the anchor when the
 * URL carries a hash (the nav links to /#work and /#contact).
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
    // `key` changes on every navigation, including a repeat click on the link
    // for the location you are already at. Without it, clicking "Work" while
    // sitting at /#work but scrolled elsewhere would do nothing.
  }, [pathname, hash, key]);

  return null;
}
