"use client";

import Image from "next/image";
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import OgStamp from "@/components/OgStamp";
import { OG92_NAME, OG92_TAGLINE, OG92_SUBLINE, OG92_HERO_SUBTEXT, CONTRACT_ADDRESS } from "@/lib/og92";

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="min-h-[100dvh] sm:min-h-screen flex items-center pt-20 sm:pt-16 pb-8 bg-gradient-warm relative overflow-hidden px-4 sm:px-6 lg:px-8 safe-area-padding safe-area-bottom">
      {/* Sticker: trophy - top right */}
      <div className="absolute top-20 right-4 sm:right-8 lg:right-16 w-24 h-32 sm:w-32 sm:h-40 lg:w-40 lg:h-52 z-10 pointer-events-none opacity-80 sm:opacity-90 hover:opacity-100 transition-opacity">
        <Image
          src="/og92-sticker-trophy.png"
          alt=""
          width={160}
          height={208}
          className="object-contain drop-shadow-lg w-full h-full"
        />
      </div>
      <div className="container-main w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gold animate-shimmer">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Solana&apos;s oldest legend
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-charcoal leading-tight">
              {OG92_NAME}
            </h1>
            <div className="space-y-2">
              <p className="text-xl sm:text-2xl text-charcoal/80 font-medium">
                {OG92_TAGLINE}
              </p>
              <p className="text-lg text-charcoal/60 italic">
                &ldquo;{OG92_SUBLINE}&rdquo;
              </p>
              <p className="text-base text-charcoal/70 max-w-md">
                {OG92_HERO_SUBTEXT}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <CopyButton
                text={CONTRACT_ADDRESS}
                label="Copy CA"
                variant="primary"
              />
              <a href="#about" className="btn-secondary">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                Join the ride
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end animate-fade-in-up delay-200">
            <div className="relative animate-float group">
              {!imageError ? (
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-lift border-4 border-white ring-4 ring-gold/20 transition-all duration-300 group-hover:ring-4 group-hover:ring-gold/50 group-hover:shadow-[0_20px_50px_-12px_rgba(255,159,67,0.25)]">
                  <Image
                    src="/og-coin.png"
                    alt="OG coin — Oldest Grandpa, EST 1933"
                    fill
                    sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                    className="object-contain"
                    priority
                    onError={() => setImageError(true)}
                  />
                </div>
              ) : (
                <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-parchment border-4 border-white shadow-lift flex flex-col items-center justify-center">
                  <span className="text-8xl font-display font-bold text-gold/30">92</span>
                  <span className="text-lg font-display text-charcoal/40 mt-2">{OG92_NAME}</span>
                  <OgStamp size="lg" className="mt-4 opacity-40" />
                </div>
              )}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gold/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-sky/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-2 sm:left-4 lg:left-12 w-20 h-28 sm:w-28 sm:h-36 lg:w-36 lg:h-44 z-10 pointer-events-none opacity-80 sm:opacity-90 hover:opacity-100 transition-opacity">
        <Image
          src="/og92-sticker-glow.png"
          alt=""
          width={144}
          height={176}
          className="object-contain drop-shadow-lg w-full h-full"
        />
      </div>
      <div className="absolute bottom-8 right-4 sm:right-8 lg:right-20 w-28 h-36 sm:w-36 sm:h-44 lg:w-44 lg:h-56 z-10 pointer-events-none opacity-80 sm:opacity-90 hover:opacity-100 transition-opacity">
        <Image
          src="/og92-sticker-drink.png"
          alt=""
          width={176}
          height={224}
          className="object-contain drop-shadow-lg w-full h-full"
        />
      </div>
    </section>
  );
}
