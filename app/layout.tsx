import type { Metadata, Viewport } from "next";
import { Nunito, Fredoka } from "next/font/google";
import { OG92_NAME, OG92_TAGLINE } from "@/lib/og92";
import ScrollToTopOnLoad from "@/components/ScrollToTopOnLoad";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0D5C5C",
  viewportFit: "cover",
};

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${OG92_NAME} — ${OG92_TAGLINE}`,
  description: "OG — 92 years young. Still holding. Solana's oldest legend shares wisdom and love with his internet familia.",
  keywords: ["OG", "crypto", "meme coin", "wisdom", "satire", "holding"],
  icons: {
    icon: [{ url: "/og-coin.png", type: "image/png" }],
    apple: "/og-coin.png",
  },
  openGraph: {
    title: `${OG92_NAME} — ${OG92_TAGLINE}`,
    description: "OG — 92 years young. Still holding. Solana's oldest legend.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${OG92_NAME} — ${OG92_TAGLINE}`,
    description: "OG — 92 years young. Still holding. Solana's oldest legend.",
  },
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className={`scroll-smooth scrollbar-hide ${nunito.variable} ${fredoka.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-cream text-charcoal antialiased font-sans overflow-x-hidden scrollbar-hide" suppressHydrationWarning>
        <div id="__app" suppressHydrationWarning>
          <ScrollToTopOnLoad />
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
