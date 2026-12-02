import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono, Fraunces } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { EntranceMotion } from "@/components/entrance-motion";
import { SiteFooter } from "@/components/site-footer";
import { profile } from "@/data/projects";
import "./globals.css";

const sans = Manrope({ variable: "--font-sans-source", subsets: ["latin"], display: "swap" });
const mono = IBM_Plex_Mono({ variable: "--font-mono-source", subsets: ["latin"], weight: ["400", "500"], preload: false, display: "swap" });
const display = Fraunces({ variable: "--font-display-source", subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Software Engineer Portfolio",
  description: "Software engineer building reliable product systems, service workflows and applied-ML tools.",
  alternates: { canonical: "/" },
  keywords: ["software engineer intern", "Next.js", "TypeScript", "PostgreSQL", "Delhi"],
  openGraph: { type: "profile", title: "Software Engineer Portfolio", description: "Reliable product systems, service workflows and applied-ML tools.", url: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Person", "ProfilePage"],
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
    sameAs: [profile.github, profile.leetcode, profile.linkedin],
    knowsAbout: ["Backend development", "TypeScript", "PostgreSQL", "Python", "Data structures and algorithms"],
  };
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <head />
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          <EntranceMotion>{children}<SiteFooter /></EntranceMotion>
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
