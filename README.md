# OG — 92 years young. Still holding.

A single-page scroll website for the OG satirical crypto project. Youth-friendly, tropical, and full of wisdom.

![OG](https://img.shields.io/badge/OG-Satire%20Coin-gold)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📝 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Contract Address (REQUIRED - replace with your actual CA)
NEXT_PUBLIC_OG92_CA=YOUR_CONTRACT_ADDRESS_HERE

# Social Links (OPTIONAL - will use placeholders if not set)
NEXT_PUBLIC_X_URL=https://x.com/YourHandle
NEXT_PUBLIC_TELEGRAM_URL=https://t.me/YourGroup
NEXT_PUBLIC_DEX_URL=https://dexscreener.com/solana/YOUR_PAIR
NEXT_PUBLIC_CHART_URL=https://dextools.io/app/ether/pair-explorer/YOUR_PAIR
```

### Where to Edit Content

| What | File | Notes |
|------|------|-------|
| **Wisdom Quotes** | `lib/og92.ts` | Edit `WISDOM_QUOTES` array |
| **Contract Address** | `.env.local` | Set `NEXT_PUBLIC_OG92_CA` |
| **Social Links** | `.env.local` | See env vars above |
| **Site Name/Taglines** | `lib/og92.ts` | Edit `OG92_NAME`, `OG92_TAGLINE`, `OG92_SUBLINE` |
| **OG's Rules** | `lib/og92.ts` | Edit `OG_RULES` array |
| **Timeline Events** | `lib/og92.ts` | Edit `TIMELINE_EVENTS` array |
| **How It Works Cards** | `lib/og92.ts` | Edit `HOW_IT_WORKS` array |

### Adding the OG Image

Place your image at:
```
public/og92.png
```

Recommended specs:
- Square aspect ratio (1:1)
- At least 800x800px
- PNG format with transparency (optional)

If no image exists, a styled placeholder will display automatically.

## 🎨 Design System

The design uses a warm, youth-friendly palette defined in `app/globals.css`:

| Color | CSS Variable | Use |
|-------|--------------|-----|
| Cream | `--color-cream` | Background |
| Parchment | `--color-parchment` | Cards, surfaces |
| Charcoal | `--color-charcoal` | Text |
| Gold | `--color-gold` | Primary accent |
| Sky Blue | `--color-sky` | Secondary accent |
| Sage | `--color-sage` | Success states |
| Coral | `--color-coral` | Highlight accent |

## 📁 Project Structure

```
├── app/
│   ├── globals.css      # Tailwind + custom design system
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main single-page site
├── components/
│   ├── Header.tsx       # Sticky navigation header
│   ├── Section.tsx      # Section wrapper component
│   ├── WisdomCards.tsx  # Quote card grid
│   ├── CopyButton.tsx   # Copy-to-clipboard button
│   ├── SocialLinks.tsx  # Social media links
│   └── OgStamp.tsx      # "OG Approved" SVG stamp
├── lib/
│   └── og92.ts          # All site data & helpers
├── public/
│   └── og92.png         # (Add your image here)
└── package.json
```

## ✨ Features

- **Single-page scroll** — No routing, just smooth anchor navigation
- **Daily Wisdom** — Deterministic quote of the day (same for all visitors)
- **Shareable Cards** — Copy quotes or share directly to X/Twitter
- **Responsive** — Mobile-first design
- **Fast** — Minimal dependencies, optimized for performance
- **Accessible** — Semantic HTML, focus states, ARIA labels

## 🛠 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📜 License

This is a satirical project. Use at your own risk. Not financial advice.

---

*"OG is satire. The wisdom is real."*
