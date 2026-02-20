"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS, OG92_NAME } from "@/lib/og92";

/**
 * Sticky header with desktop nav and mobile drawer.
 * Touch-friendly (min 44px tap targets on mobile).
 * Always renders same structure so server and client HTML match (no hydration mismatch).
 */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-area-padding ${
          isScrolled ? "glass border-b border-subtle shadow-soft" : "bg-transparent"
        }`}
      >
        <div className="container-main mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <a
              href="#"
              className="flex items-center gap-2 font-serif text-xl font-bold text-charcoal hover:text-gold transition-colors focus-ring rounded-lg min-h-[44px] min-w-[44px] sm:min-w-0 items-center justify-center sm:justify-start"
              aria-label={`${OG92_NAME} home`}
            >
              <span>{OG92_NAME}</span>
            </a>

            <nav className="hidden sm:flex items-center gap-1" aria-label="Main">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link-underline px-4 py-2.5 min-h-[44px] flex items-center text-sm font-medium rounded-lg focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="sm:hidden flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg transition-all duration-200 hover:bg-charcoal/5 hover:text-gold text-charcoal/80"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay + drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 sm:hidden"
          aria-hidden="true"
        >
          <button
            type="button"
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <nav
            className="absolute top-0 right-0 bottom-0 w-full max-w-[280px] bg-cream border-l border-charcoal/10 shadow-lift flex flex-col pt-20 pb-8 px-4 safe-area-padding"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-center min-h-[48px] px-4 py-3 text-base font-medium text-charcoal hover:bg-parchment hover:text-gold rounded-xl transition-colors"
                onClick={closeMobile}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
