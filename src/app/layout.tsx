import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Geist, Geist_Mono, Instrument_Serif, Pacifico } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CursorField } from "@/components/ui/cursor-field";
import { data } from "@/data/data";
import Image from "next/image";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CommandPalette } from "@/components/command-palette/command-palette";
import { getAllPostsAsync, getPortfolioData } from "@/lib/content";
import { ViewTransitions } from "next-view-transitions";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const instrument = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPortfolioData();
  const url = site.siteUrl || SITE_URL;
  const title = site.siteTitle || SITE_TITLE;
  const description = site.siteDescription || SITE_DESCRIPTION;
  const siteName = site.name || SITE_NAME;

  return {
    metadataBase: new URL(url),
    title,
    description,
    icons: {
      icon: [
        { url: "/logo/logo.svg", type: "image/svg+xml" },
        { url: "/favicon-196.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon.ico" },
      ],
      apple: [{ url: "/apple-icon-180.png", sizes: "180x180" }],
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [portfolio, posts] = await Promise.all([
    getPortfolioData(),
    getAllPostsAsync(),
  ]);
  const palettePosts = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
  }));

  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} ${instrument.variable} antialiased relative`}
        >
          <ThemeProvider attribute="class" defaultTheme="dark">
            <CursorField />
            <div className="relative z-10">
            <Navbar navItems={data.nav} />
            <CommandPalette posts={palettePosts} />
            <Image
              src="/layout/background-ellipse3.svg"
              alt=""
              fill={false}
              width={0}
              height={0}
              className="hidden dark:block z-1 blur-lg absolute max-w-5xl top-0 left-1/2 transform -translate-x-1/2 -translate-y-5/9 w-full pointer-events-none select-none"
              aria-hidden="true"
            />
            {children}
            <Footer site={portfolio.site} contacts={portfolio.contacts} />
            </div>
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ViewTransitions>
  );
}
