import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On every route/hash change, scrolls to the matching element if a
 * hash is present, otherwise scrolls to the top of the page. Needed
 * because React Router doesn't do this automatically, and our nav
 * links (e.g. "/#speakers") need to work when navigating in from a
 * different page like /about.
 */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a tick for the target route's content to mount.
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return null;
}
