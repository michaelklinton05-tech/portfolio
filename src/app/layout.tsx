import type { Metadata, Viewport } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono, Cormorant_Garamond, STIX_Two_Text, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Nav from "@/components/ui/Nav";
import Preloader from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/Primitives";
import MotionProvider from "@/components/ui/MotionProvider";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-grotesk", display: "swap" });
const jet = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jet", display: "swap" });
// Faces used only inside the code-drawn project previews, so each reads like the real site. Not preloaded.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap", preload: false });
const stix = STIX_Two_Text({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-stix", display: "swap", preload: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-jakarta", display: "swap", preload: false });

const fullName = `${site.firstName} ${site.lastName}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${fullName} — ${site.role}`, template: `%s — ${fullName}` },
  description: site.tagline,
  keywords: ["frontend developer", "creative developer", "portfolio", "Next.js", "WebGL", "GSAP", "interaction design", "React"],
  authors: [{ name: fullName }],
  openGraph: {
    type: "website",
    title: `${fullName} — ${site.role}`,
    description: site.tagline,
    url: site.url,
    siteName: fullName,
  },
  twitter: { card: "summary_large_image", title: `${fullName} — ${site.role}`, description: site.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05050b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${grotesk.variable} ${jet.variable} ${cormorant.variable} ${stix.variable} ${jakarta.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[300] rounded-full bg-acid px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll>
            <Preloader />
            <ScrollProgress />
            <Nav />
            <main id="main">{children}</main>
            <Cursor />
            <div className="grain" aria-hidden />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
