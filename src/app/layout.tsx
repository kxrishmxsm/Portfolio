import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl ?? new URL("http://localhost:3000"),
  title: site.title,
  description: site.description,
  applicationName: "Karishma S M Portfolio",
  keywords: ["Karishma S M", "AI software engineer", "agentic workflows", "prompt engineering", "REST microservices", "FastAPI", "Next.js", "LangGraph", "MCP"],
  alternates: siteUrl ? { canonical: siteUrl.href } : undefined,
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: siteUrl?.href,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl?.href,
  image: siteUrl ? new URL("/profile.jpg", siteUrl).href : undefined,
  jobTitle: "Associate Software Engineer",
  sameAs: [site.linkedIn],
  knowsAbout: ["AI application engineering", "Agentic workflows", "Prompt engineering", "REST APIs", "Microservices"],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json">{JSON.stringify(person).replace(/</g, "\\u003c")}</script>
        {children}
      </body>
    </html>
  );
}
