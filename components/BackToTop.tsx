"use client";

import { useState, useEffect } from "react";

/** Floating back-to-top button; appears after scrolling down. Renders only after mount so server sends nothing (no div) and client matches. */
export default function BackToTop() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [mounted]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) return null;

  return (
    <div
      className="fixed z-40 right-4 sm:right-6 bottom-4 sm:bottom-6"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0)", paddingRight: "env(safe-area-inset-right, 0)" }}
      aria-hidden
    >
      {visible ? (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-white shadow-lg transition-all duration-300 hover:bg-gold-dark hover:shadow-[0_8px_30px_-6px_rgba(255,159,67,0.5)] focus-ring"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
