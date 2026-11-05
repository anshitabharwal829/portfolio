import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { Shell } from "@/components/shell";
import { SiteFooter } from "@/components/site-footer";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

const title = `${profile.name} — AI Engineer & Full-Stack Developer`;
export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  title,
  description: profile.summary,
  openGraph: { title, description: profile.summary, type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.summary },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#e9e4f7" }, { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" }], colorScheme: "dark light" };

// Runs before first paint so the saved / system theme never flashes the wrong palette.
const THEME_INIT = `try{var p=localStorage.getItem("theme");if(p!=="light"&&p!=="dark")p="system";var d=document.documentElement;d.dataset.themePref=p;d.dataset.theme=p==="system"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):p}catch(e){}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "AI Engineer & Full-Stack Developer",
  url: profile.siteUrl,
  email: profile.email,
  address: { "@type": "PostalAddress", addressLocality: "Jalandhar", addressRegion: "Punjab", addressCountry: "IN" },
  sameAs: [profile.links.github, profile.links.linkedin],
  alumniOf: "Lyallpur Khalsa College Technical Campus",
  worksFor: { "@type": "Organization", name: "Signity Software Solutions Pvt. Ltd." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} data-theme="dark" data-theme-pref="system" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <Shell>
          {children}
          <SiteFooter />
        </Shell>
      </body>
    </html>
  );
}
