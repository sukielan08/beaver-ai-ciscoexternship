import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ThemeScript } from "@/components/nexus/ThemeScript";

export const metadata: Metadata = {
  title: "Buc-ee's Beaver AI — Cisco-Powered Operations Intelligence",
  description: "AI Operations Intelligence Platform for Buc-ee's travel centers. Predict demand, optimize food production, reduce waste, and secure AI-powered decision making.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-background text-text-primary font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
