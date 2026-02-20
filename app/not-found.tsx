import Link from "next/link";
import { OG92_NAME } from "@/lib/og92";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col items-center justify-center px-6">
      <h1 className="font-display font-bold text-4xl sm:text-5xl text-charcoal mb-2">
        404
      </h1>
      <p className="text-charcoal/70 text-center mb-6">
        This page wandered off. Legends never die — but this link did.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-gold text-white font-semibold hover:opacity-90 transition-opacity"
      >
        Back to {OG92_NAME}
      </Link>
    </div>
  );
}
