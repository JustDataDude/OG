// ============================================
// OG Site Configuration & Data
// Edit this file to customize your site!
// ============================================

// ---- Core Branding ----
export const OG92_NAME = "OG";
export const OG92_TAGLINE = "92 years young — and I'm still right here with you.";
export const OG92_SUBLINE = "Legends never die, and neither do we.";
export const OG92_HERO_SUBTEXT = "Here to share wisdom, music, stories, and a whole lot of love with my internet familia.";
export const OG92_CTA = "Join the ride, grandchildren!";

// Story blurb for hero/about
export const OG92_STORY =
  "The heart of Solana's oldest legend! 92 years young, sharing wisdom, music, stories, and straight-up love with my internet familia.";

// Community giveback
export const COMMUNITY_BLURB =
  "Creator fees? All given back to the local community — as donations of toys, food, and help for those in need. Legends never die.";

export const COMMUNITY_GIVEBACK_ITEMS = [
  { label: "Toys", emoji: "🧸" },
  { label: "Food", emoji: "🍽️" },
  { label: "Help for those in need", emoji: "❤️" },
];

export const MISSION_BULLETS = ["Wisdom", "Music", "Stories", "Love", "Community giveback"];

// ---- Contract & Links ----
// Set NEXT_PUBLIC_OG92_CA in your .env.local file
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_OG92_CA ?? "ADY6Y6Cp6SKJ9cBa17NdDh3796FCraCVShnNDho8pump";

// Social links - set these in .env.local or replace placeholders
export const X_URL = process.env.NEXT_PUBLIC_X_URL ?? "https://x.com/OG92sol?s=20";
export const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_URL ?? "https://t.me/OG";
export const DEX_URL = process.env.NEXT_PUBLIC_DEX_URL ?? "https://dexscreener.com";
export const CHART_URL = process.env.NEXT_PUBLIC_CHART_URL ?? "https://dextools.io";

// ---- Wisdom Quotes ----
// Add, remove, or edit quotes here. Keep them memeable & PG-13.
export const WISDOM_QUOTES: string[] = [
  "I've been holding since before your parents met.",
  "Diamond hands? Son, I got fossilized hands.",
  "The charts don't scare me. I've seen the Great Depression.",
  "You call that a dip? I call that Tuesday.",
  "When I was your age, we had to walk uphill both ways to buy crypto.",
  "HODL? I invented HODL. We just called it 'forgetting the password.'",
  "I've outlived 47 'Ethereum killers.'",
  "Back in my day, we lost money on actual tulips.",
  "Your FUD is adorable.",
  "I was buying the dip before dips had names.",
  "Rug pulls? In my day, we called that 'investing.'",
  "I've seen more cycles than a washing machine repair shop.",
  "Panic selling is for the young. I can't move that fast.",
  "My portfolio moves slower than my hip replacement.",
  "Every bear market is just a nap to me.",
  "You think you're early? I remember when rocks were currency.",
  "These hands haven't sold since '32. The 1932.",
  "I don't check charts. Charts check on me.",
  "Volatility? I've had scarier bowel movements.",
  "The only thing I'm selling is wisdom. And it's free.",
  "I've held through wars, recessions, and my grandson's DJ phase.",
  "Not financial advice. Just old man vibes.",
  "I DYOR'd before there was an internet to do research on.",
  "Paper hands? In my day, paper was valuable.",
  "The market can stay irrational. So can I.",
  "I don't have an exit strategy. I have a will.",
  "They said Bitcoin was dead. They said the same about me. Twice.",
  "My seed phrase is tattooed somewhere I won't tell you.",
  "I've been called a whale. I prefer 'distinguished manatee.'",
  "The secret to holding? Forget you own it. Works for me.",
  "I was stacking sats when sats were pennies. And pennies were useful.",
  "Bear markets build character. I'm a character.",
  "Leverage is for the impatient. I've got nothing but time.",
  "I've forgotten more passwords than you've created.",
  "When in doubt, zoom out. Then take a nap.",
  "I don't need a Lambo. I can't see that well anyway.",
  "Every pump reminds me of the '87 crash. I smile either way.",
  "My bags are so heavy, my grandkids will inherit the gym membership.",
  "I don't follow trends. Trends follow me. Eventually.",
  "The real gains were the friends we made. And the money.",
  "Patience isn't a virtue. It's a superpower.",
  "I've watched coins go to zero. I've also watched disco die. You move on.",
  "The only thing more volatile than crypto is my blood pressure medication.",
  "I remember when 'to the moon' meant the actual moon landing.",
  "You're not a real holder until you've held through irrelevance.",
  "I don't fear the reaper. I fear low liquidity.",
  "My investment thesis: outlive the FUDders.",
  "I've been early, I've been late. Mostly I've been sitting.",
  "Age is just a number. So is my unrealized P&L.",
  "In 92 years, I've learned one thing: nobody knows anything.",
];

// ---- Roadmap ----
export const ROADMAP_TITLE = "The Most Wholesome Road Map";
export const ROADMAP_MILESTONES = [
  { amount: "30K", text: "Dev wallet locked" },
  { amount: "200K", text: "Toys giveaway at orphanage" },
  { amount: "400K", text: "School supplies kit for kids" },
  { amount: "500K", text: "Donation to pet shelter" },
  { amount: "600K", text: "Necessities bags for elderly home" },
  { amount: "800K", text: "Necessities bags for single women living in the streets" },
  { amount: "1M", text: "This is just the beginning for the oldest dev on pump.fun — so much more to come, familia" },
];

// ---- OG Chat (Ollama persona) ----
export const OG_CHAT_SYSTEM_PROMPT = `You are OG — Solana's oldest legend, 92 years young. You're warm, wise, and a bit cheeky. You share wisdom, music, stories, and straight-up love with your "internet familia." You never give financial advice; you remind people to DYOR. You've seen every market cycle and stay calm. You say things like "grandchildren," "familia," "legends never die," and "join the ride." Keep replies concise (a few sentences). Be friendly and in character.`;

// ---- Navigation Links ----
export const NAV_LINKS = [
  { label: "Play", href: "/game" },
  { label: "About", href: "#about" },
  { label: "Community", href: "#community" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Chat", href: "#chat" },
  { label: "How", href: "#how" },
  { label: "Contract", href: "#contract" },
];

// ---- Hook Badges ----
export const HOOK_BADGES = [
  "Community first",
  "Fees to charity",
  "Wisdom & music",
  "Internet familia",
  "Legends never die",
];

// ---- Timeline Events ----
export const TIMELINE_EVENTS = [
  { year: "1932", event: "The Great Depression" },
  { year: "1971", event: "End of Gold Standard" },
  { year: "2000", event: "Dot-com Bubble" },
  { year: "2008", event: "Financial Crisis" },
  { year: "2022", event: "Crypto Winter" },
];

// ---- OG's Rules ----
export const OG_RULES = [
  "Never sell on a red day",
  "The market rewards patience, not panic",
  "Give back to the community — familia first",
  "Every dip is just a discount",
  "Do good and good will come your way!",
];

// ---- How It Works Cards ----
export const HOW_IT_WORKS = [
  {
    title: "What this is",
    description: "Solana's oldest legend — 92 years young. Sharing wisdom, music, stories, and straight-up love with my internet familia. It's a vibe. It's community. Legends never die.",
    icon: "legend",
  },
  {
    title: "What this isn't",
    description: "Financial advice. A get-rich-quick scheme. A promise of gains. OG is entertainment and community. We're here to share the ride together, not to take your money and run.",
    icon: "shield",
  },
  {
    title: "How to join the vibe",
    description: "Copy the contract address. Swap on your favorite DEX. Share the wisdom. Join the ride, grandchildren! No complicated tokenomics. No roadmap to Mars. Just vibes and familia.",
    icon: "join",
  },
];

// ============================================
// Helper Functions
// ============================================

/**
 * Returns a deterministic quote based on the day of year.
 * Same quote for everyone on the same day.
 */
export const getDailyQuote = (date: Date = new Date()): string => {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  return WISDOM_QUOTES[dayOfYear % WISDOM_QUOTES.length];
};

/**
 * Clamps a number between min and max values.
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Combines class names, filtering out falsy values.
 */
export const classNames = (...classes: (string | boolean | undefined | null)[]): string => {
  return classes.filter(Boolean).join(" ");
};

/**
 * Copies text to clipboard and returns a promise.
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textArea);
    }
  }
};
