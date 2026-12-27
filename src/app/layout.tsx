import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import { AudioProvider } from "@/components/AudioContext";
import { AppShell } from "@/components/AppShell";
import { SmoothScrollProvider } from "@/components/SmoothScroll";
import { siteConfig } from "@/data/siteConfig";
import { Analytics } from "@vercel/analytics/next";

const heroFont = localFont({
  src: "./fonts/barlow-condensed-latin-700-normal.woff2",
  weight: "700",
  display: "swap",
  variable: "--font-hero",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://heydilshan.me"),
  title: `${siteConfig.name} — ${siteConfig.siteName}`,
  description: siteConfig.sidebarBio,
  keywords: [
    "Dilshan",
    "AI Infrastructure Engineer",
    "Full-Stack Developer",
    "Distributed Systems Architect",
    "vLLM",
    "RAG Architecture",
    "Machine Learning",
    "Next.js",
    "Python",
    "PyTorch",
    "Kubernetes",
  ],
  authors: [{ name: siteConfig.name, url: "https://heydilshan.me" }],
  creator: siteConfig.name,
  alternates: {
    canonical: "https://heydilshan.me",
    types: {
      "application/rss+xml": "https://heydilshan.me/feed.xml",
    },
  },
  openGraph: {
    title: `${siteConfig.name} — AI Infrastructure & Full-Stack Systems Engineer`,
    description: siteConfig.sidebarBio,
    url: "https://heydilshan.me",
    siteName: siteConfig.siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI Infrastructure & Full-Stack Systems Engineer`,
    description: siteConfig.sidebarBio,
    creator: "@dilshanverse",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className="font-sans"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@600;700;800;900&family=Oswald:wght@600;700&family=Bebas+Neue&family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('portfolio_theme') || 'dark';
                document.documentElement.setAttribute('data-portfolio-theme', theme);
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={heroFont.variable} suppressHydrationWarning>
        <ThemeProvider>
          <AudioProvider>
            <SmoothScrollProvider>
              <AppShell>{children}</AppShell>
            </SmoothScrollProvider>
          </AudioProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
