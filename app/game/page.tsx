"use client";

import Link from "next/link";

export default function GamePage() {
  return (
    <div
      className="fixed inset-0 bg-charcoal flex flex-col"
      style={{
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="flex justify-between items-center px-2 py-1 bg-charcoal/90">
        <Link
          href="/"
          className="text-cream hover:text-gold text-sm font-medium focus-ring rounded px-2 py-1"
        >
          Back to site
        </Link>
        <span className="text-cream/80 text-sm">OG Saves the Day</span>
      </div>
      <iframe
        src="/og-saves-the-day.html"
        title="OG Saves the Day"
        className="flex-1 min-h-0 w-full border-0"
      />
    </div>
  );
}
