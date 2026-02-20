"use client";

import Image from "next/image";
import { useState } from "react";
import Header from "@/components/Header";
import Section from "@/components/Section";
import OGChat from "@/components/OGChat";
import CopyButton from "@/components/CopyButton";
import SocialLinks from "@/components/SocialLinks";
import OgStamp from "@/components/OgStamp";
import {
  OG92_NAME,
  OG92_TAGLINE,
  OG92_SUBLINE,
  OG92_HERO_SUBTEXT,
  OG92_STORY,
  OG92_CTA,
  CONTRACT_ADDRESS,
  HOOK_BADGES,
  TIMELINE_EVENTS,
  OG_RULES,
  HOW_IT_WORKS,
  COMMUNITY_BLURB,
  COMMUNITY_GIVEBACK_ITEMS,
  ROADMAP_TITLE,
  ROADMAP_MILESTONES,
} from "@/lib/og92";

// ============================================
// Video Banner
// ============================================
const VideoBanner = () => {
  return (
    <div className="w-full bg-charcoal overflow-hidden">
      <video
        className="w-full h-auto max-h-[50vh] object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-label="OG banner"
      >
        <source src="/OGBannerfinal.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

// ============================================
// Hero Section
// ============================================
const HeroSection = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="min-h-screen flex items-center pt-20 sm:pt-16 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-warm relative overflow-hidden">
      {/* Sticker: trophy - top right; smaller on mobile to avoid overlap */}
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="space-y-6 animate-fade-in-up">
            {/* Eyebrow */}
            <span className="inline-flex items-center gap-2 text-sm font-medium text-gold">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              Solana&apos;s oldest legend
            </span>

            {/* Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-charcoal leading-tight">
              {OG92_NAME}
            </h1>

            {/* Taglines */}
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

            {/* CTA Buttons */}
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

          {/* Right: OG coin */}
          <div className="flex justify-center lg:justify-end animate-fade-in-up delay-200">
            <div className="relative">
              {!imageError ? (
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-lift border-4 border-white ring-4 ring-gold/20">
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

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gold/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-sky/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
      {/* Sticker: glow stick - bottom left; smaller on mobile */}
      <div className="absolute bottom-8 left-2 sm:left-4 lg:left-12 w-20 h-28 sm:w-28 sm:h-36 lg:w-36 lg:h-44 z-10 pointer-events-none opacity-80 sm:opacity-90 hover:opacity-100 transition-opacity">
        <Image
          src="/og92-sticker-glow.png"
          alt=""
          width={144}
          height={176}
          className="object-contain drop-shadow-lg w-full h-full"
        />
      </div>
    </section>
  );
};

// ============================================
// Hook Strip (Badges)
// ============================================
const HookStrip = () => {
  return (
    <div className="bg-parchment border-y border-sky/20 py-6 overflow-hidden">
      <div className="container-main px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {HOOK_BADGES.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// About Section
// ============================================
const AboutSection = () => {
  return (
    <Section id="about" variant="parchment">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="section-heading">
            About {OG92_NAME}
          </h2>
          <p className="section-subheading mx-auto">
            The heart of Solana&apos;s oldest legend.
          </p>
        </div>

        {/* What OG is about - video */}
        <div className="mb-12">
          <h3 className="text-xl font-display font-bold text-charcoal mb-4 text-center">
            See what {OG92_NAME} is about
          </h3>
          <div className="rounded-2xl overflow-hidden shadow-lift border-2 border-sky/20 bg-charcoal">
            <video
              className="w-full h-auto"
              controls
              playsInline
              aria-label="Video about what OG is"
            >
              <source src="/og-about.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Lore */}
        <div className="card bg-white p-8 mb-10">
          <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
            {OG92_STORY} Creator fees? All given back to the local community — as donations of toys, food, and help for those in need.
          </p>
          <p className="text-lg text-charcoal/80 leading-relaxed">
            I&apos;m not here to pump your bags. I&apos;m here to share wisdom, music, stories, and straight-up love with my internet familia. Every dip is temporary; the only thing that lasts is patience — and taking care of each other. Legends never die. Join the ride, grandchildren!
          </p>
        </div>

        {/* OG's Rules */}
        <div className="mb-12">
          <h3 className="text-xl font-serif font-bold text-charcoal mb-4 text-center">
            {OG92_NAME}&apos;s Rules
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {OG_RULES.map((rule) => (
              <span
                key={rule}
                className="inline-flex items-center px-4 py-2 rounded-full bg-white text-charcoal/70 text-sm font-medium border border-charcoal/10 shadow-soft"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold mr-2" />
                {rule}
              </span>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-xl font-serif font-bold text-charcoal mb-6 text-center">
            Cycles Survived
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {TIMELINE_EVENTS.map((event) => (
              <div
                key={event.year}
                className="flex flex-col items-center px-4 py-3 rounded-xl bg-white border border-charcoal/5 shadow-soft"
              >
                <span className="text-2xl font-serif font-bold text-gold">
                  {event.year}
                </span>
                <span className="text-xs text-charcoal/60 mt-1">
                  {event.event}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

// ============================================
// Community / Give Back Section
// ============================================
const CommunitySection = () => {
  return (
    <Section id="community" variant="default">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="section-heading mb-4">
          Creator fees. Community love.
        </h2>
        <p className="section-subheading mx-auto mb-10">
          {COMMUNITY_BLURB}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {COMMUNITY_GIVEBACK_ITEMS.map((item) => (
            <div
              key={item.label}
              className="card-hover flex flex-col items-center gap-2 px-6 py-4 min-w-[140px]"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-sm font-medium text-charcoal">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

// ============================================
// Roadmap Section
// ============================================
const RoadmapSection = () => {
  return (
    <Section id="roadmap" variant="parchment">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-heading">
            {ROADMAP_TITLE}
          </h2>
          <p className="section-subheading mx-auto">
            Milestones we hit together — every step goes back to the community.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lift border-2 border-sky/20 bg-white">
          <Image
            src="/roadmap.png"
            alt="The Most Wholesome Road Map - OG community milestones from 30K to 1M"
            width={1200}
            height={800}
            className="w-full h-auto object-contain"
          />
        </div>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Roadmap milestones">
          {ROADMAP_MILESTONES.map((m) => (
            <li
              key={m.amount}
              className="flex items-start gap-3 p-4 rounded-xl bg-white border border-sky/20 shadow-soft"
            >
              <span className="font-display font-bold text-gold text-lg shrink-0">{m.amount}</span>
              <span className="text-charcoal/90 text-sm leading-relaxed">{m.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

// ============================================
// Talk to OG (Chat) Section
// ============================================
const ChatSection = () => {
  return (
    <Section id="chat" variant="default">
      <div className="text-center mb-10">
        <h2 className="section-heading">
          Talk to {OG92_NAME}
        </h2>
        <p className="section-subheading mx-auto">
          Chat with OG — his voice is powered by ElevenLabs. Replies use Gemini when deployed, or your local Ollama in dev.
        </p>
        <p className="text-sm text-charcoal/60 mt-2">
          Set <code className="bg-charcoal/10 px-1 rounded">GOOGLE_GEMINI_API_KEY</code> in env for cloud chat, or run Ollama locally (e.g. <code className="bg-charcoal/10 px-1 rounded">ollama run gemma3:4b</code>).
        </p>
      </div>
      <OGChat />
    </Section>
  );
};

// ============================================
// How It Works Section
// ============================================
const HowSection = () => {
  return (
    <Section id="how" variant="default">
      <div className="text-center mb-12">
        <h2 className="section-heading">
          How It Works
        </h2>
        <p className="section-subheading mx-auto">
          Simple. No fluff. Just vibes.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {HOW_IT_WORKS.map((card, index) => (
          <div
            key={card.title}
            className="card-hover p-6 text-center"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Emoji */}
            <span className="text-4xl mb-4 block">{card.emoji}</span>
            
            {/* Title */}
            <h3 className="text-xl font-serif font-bold text-charcoal mb-3">
              {card.title}
            </h3>
            
            {/* Description */}
            <p className="text-charcoal/70 leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

// ============================================
// Contract Section
// ============================================
const ContractSection = () => {
  return (
    <Section id="contract" variant="parchment">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="section-heading mb-4">
          Contract Address
        </h2>
        <p className="section-subheading mx-auto mb-8">
          Copy and paste into your preferred DEX.
        </p>

        {/* Contract Box */}
        <div className="card bg-white p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Address display */}
            <div className="flex-1 w-full">
              <code className="block w-full px-4 py-3 bg-parchment rounded-lg text-charcoal font-mono text-sm sm:text-base break-all text-left">
                {CONTRACT_ADDRESS}
              </code>
            </div>
            
            {/* Copy button */}
            <CopyButton
              text={CONTRACT_ADDRESS}
              label="Copy"
              variant="primary"
            />
          </div>
          
          <p className="text-sm text-charcoal/50 mt-4">
            Always verify the contract address before trading.
          </p>
        </div>

        {/* Social Links */}
        <SocialLinks />
      </div>
    </Section>
  );
};

// ============================================
// Footer
// ============================================
const Footer = () => {
  return (
    <footer className="bg-charcoal text-white/80 py-12 px-4 sm:px-6 lg:px-8">
      <div className="container-main text-center">
        {/* Main message */}
        <p className="text-xl font-serif mb-2">
          Legends never die. The wisdom is real.
        </p>
        <p className="text-lg text-white/70 mb-2">
          {OG92_CTA}
        </p>
        
        {/* Disclaimer */}
        <p className="text-sm text-white/50 mb-6">
          Not financial advice. DYOR.
        </p>

        {/* Divider */}
        <div className="w-16 h-px bg-white/20 mx-auto mb-6" />

        {/* Copyright */}
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} {OG92_NAME}. Made with 💛 and caffeine.
        </p>
      </div>
    </footer>
  );
};

// ============================================
// Main Page
// ============================================
const HomePage = () => {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <VideoBanner />
        <HeroSection />
        <HookStrip />
        <AboutSection />
        <CommunitySection />
        <RoadmapSection />
        <ChatSection />
        <HowSection />
        <ContractSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
