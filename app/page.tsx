import Image from "next/image";
import Header from "@/components/Header";
import Section from "@/components/Section";

// Force full static HTML at build so server and client match (no hydration mismatch)
export const dynamic = "force-static";

import BackToTop from "@/components/BackToTop";
import HeroSection from "@/components/HeroSection";
import OGChat from "@/components/OGChat";
import CopyrightYear from "@/components/CopyrightYear";
import CopyButton from "@/components/CopyButton";
import SocialLinks from "@/components/SocialLinks";
import {
  OG92_NAME,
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
const VideoBanner = () => (
  <div className="w-full bg-charcoal overflow-hidden">
    <video
      className="w-full h-auto max-h-[40vh] sm:max-h-[50vh] object-cover"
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
        <div className="text-center mb-8">
          <h2 className="section-heading">
            About {OG92_NAME}
          </h2>
          <p className="text-xl sm:text-2xl text-charcoal/85 font-serif max-w-2xl mx-auto mt-2 leading-snug">
            The heart of Solana&apos;s{" "}
            <span className="text-gradient-gold font-semibold">oldest legend</span>.
          </p>
        </div>

        {/* What OG is about - video */}
        <div className="mb-8">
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
        <div className="card bg-white p-6 sm:p-8 mb-8">
          <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
            {OG92_STORY} Creator fees? All given back to the local community — as donations of toys, food, and help for those in need.
          </p>
          <p className="text-lg text-charcoal/80 leading-relaxed">
            I&apos;m not here to pump your bags. I&apos;m here to share wisdom, music, stories, and straight-up love with my internet familia. Every dip is temporary; the only thing that lasts is patience — and taking care of each other. Legends never die. Join the ride, grandchildren!
          </p>
        </div>

        {/* OG's Rules */}
        <div className="mb-8">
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
        <p className="section-subheading mx-auto mb-6">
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
        <div className="text-center mb-6">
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
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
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
      <div className="text-center mb-6">
        <h2 className="section-heading">
          Talk to {OG92_NAME}
        </h2>
        <p className="section-subheading mx-auto">
          Chat with OG — his voice is powered by ElevenLabs.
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
      <div className="text-center mb-8">
        <h2 className="section-heading">
          How It Works
        </h2>
        <p className="section-subheading mx-auto">
          Simple. No fluff. Just vibes.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {HOW_IT_WORKS.map((card) => (
          <div
            key={card.title}
            className="card-hover p-6 text-center"
          >
            {/* Icon - professional but fun (fallback if icon missing) */}
            <div className="mb-4 flex justify-center min-h-[3rem] items-center">
              {card.icon === "legend" && (
                <svg className="w-12 h-12 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
                </svg>
              )}
              {card.icon === "shield" && (
                <svg className="w-12 h-12 text-sky" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              )}
              {card.icon === "join" && (
                <svg className="w-12 h-12 text-sage" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M18 13v6a2 2 0 01-2 2H8a2 2 0 01-2-2v-6" />
                  <polyline points="15 10 12 13 9 10" />
                  <line x1="12" y1="13" x2="12" y2="3" />
                </svg>
              )}
            </div>
            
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
    <Section id="contract" variant="parchment" className="relative overflow-visible">
      {/* Sticker: OG knight - left of contract address */}
      <div className="absolute bottom-8 left-4 sm:left-6 lg:left-12 w-20 h-28 sm:w-28 sm:h-36 lg:w-36 lg:h-48 z-10 pointer-events-none opacity-85 sm:opacity-90 hover:opacity-100 transition-opacity flex items-end">
        <Image
          src="/og92-sticker-knight.png"
          alt=""
          width={144}
          height={192}
          className="object-contain drop-shadow-lg w-full h-full object-bottom"
        />
      </div>
      <div className="max-w-3xl mx-auto text-center relative lg:ml-24">
        <h2 className="section-heading mb-4">
          Contract Address
        </h2>
        <p className="section-subheading mx-auto mb-8">
          Copy and paste into your preferred DEX.
        </p>

        {/* Contract Box */}
        <div className="card bg-white p-4 sm:p-6 mb-8 transition-shadow duration-200 focus-within:shadow-[0_0_0_2px_rgba(255,159,67,0.25),0_8px_30px_-6px_rgba(255,159,67,0.2)]">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Address display */}
            <div className="flex-1 w-full min-w-0">
              <code className="block w-full px-3 sm:px-4 py-3 bg-parchment rounded-lg text-charcoal font-mono text-xs sm:text-base break-all text-left">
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
    <footer className="bg-charcoal text-white/80 py-12 px-4 sm:px-6 lg:px-8 footer-top-gradient safe-area-bottom">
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

        {/* Copyright - year rendered client-only to avoid hydration mismatch */}
        <p className="text-xs text-white/40">
          © <CopyrightYear /> {OG92_NAME}. All rights reserved.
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
      <BackToTop />
      <main className="overflow-x-hidden" suppressHydrationWarning>
        <VideoBanner />
        <HeroSection />
        <HookStrip />
        <div className="section-divider w-full" aria-hidden />
        <AboutSection />
        <div className="section-divider w-full" aria-hidden />
        <CommunitySection />
        <div className="section-divider w-full" aria-hidden />
        <RoadmapSection />
        <div className="section-divider w-full" aria-hidden />
        <ChatSection />
        <div className="section-divider w-full" aria-hidden />
        <HowSection />
        <div className="section-divider w-full" aria-hidden />
        <ContractSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
