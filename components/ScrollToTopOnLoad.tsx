"use client";

import { useEffect } from "react";

/** Scrolls to top when the page loads or refreshes. */
export default function ScrollToTopOnLoad() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);
  return null;
}
