"use client";

import { useState, useCallback } from "react";
import { WISDOM_QUOTES, copyToClipboard } from "@/lib/og92";
import OgStamp from "./OgStamp";

interface QuoteCardProps {
  quote: string;
  index: number;
}

/**
 * Individual wisdom quote card with copy functionality.
 */
const QuoteCard = ({ quote, index }: QuoteCardProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(quote);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [quote]);

  return (
    <div
      className="card-parchment p-5 flex flex-col justify-between gap-4 relative group transition-all duration-300 hover:shadow-lift hover:-translate-y-1"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* OG Stamp - subtle in corner */}
      <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-40 transition-opacity">
        <OgStamp size="sm" />
      </div>

      {/* Quote */}
      <p className="font-serif text-charcoal text-lg leading-relaxed pr-12">
        &ldquo;{quote}&rdquo;
      </p>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Copy button */}
        <button
          type="button"
          onClick={handleCopy}
          className="btn-icon focus-ring"
          aria-label={copied ? "Copied!" : "Copy quote"}
        >
          {copied ? (
            <svg className="w-4 h-4 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          )}
        </button>

        {/* Copied feedback */}
        {copied && (
          <span className="text-xs text-sage font-medium animate-fade-in">
            Copied!
          </span>
        )}
      </div>
    </div>
  );
};

interface WisdomCardsProps {
  /** Number of quotes to display (default: 12) */
  count?: number;
  className?: string;
}

/**
 * Grid of wisdom quote cards.
 */
const WisdomCards = ({ count = 12, className = "" }: WisdomCardsProps) => {
  // Take a subset of quotes for display
  const displayQuotes = WISDOM_QUOTES.slice(0, count);

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ${className}`}
    >
      {displayQuotes.map((quote, index) => (
        <QuoteCard key={index} quote={quote} index={index} />
      ))}
    </div>
  );
};

export default WisdomCards;
