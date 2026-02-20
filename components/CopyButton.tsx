"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/og92";

interface CopyButtonProps {
  text: string;
  /** Optional label to show */
  label?: string;
  /** Button style variant */
  variant?: "primary" | "secondary" | "icon";
  /** Additional classes */
  className?: string;
}

/**
 * Button that copies text to clipboard with visual feedback.
 */
const CopyButton = ({
  text,
  label = "Copy",
  variant = "primary",
  className = "",
}: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  const baseClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    icon: "btn-icon",
  }[variant];

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseClass} ${className} focus-ring relative transition-transform duration-200 ${copied ? "scale-105" : ""}`}
      aria-label={copied ? "Copied!" : `Copy ${label}`}
    >
      {variant === "icon" ? (
        // Icon only
        copied ? (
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
        )
      ) : (
        // Button with label
        <>
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
              <span>{label}</span>
            </>
          )}
        </>
      )}
    </button>
  );
};

export default CopyButton;
