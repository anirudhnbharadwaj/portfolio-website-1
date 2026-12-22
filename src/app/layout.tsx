import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import Providers from '@/components/layout/Providers';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import TerminalDock from '@/components/terminal/TerminalDock';
import Insights from '@/components/layout/Insights';
import SectionRail from '@/components/layout/SectionRail';
import Torch from '@/components/layout/Torch';
import Preloader from '@/components/layout/Preloader';
import { seo, siteMeta } from '@/lib/content/site';

import '../styles/globals.css';

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const display = Newsreader({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: {
    default: seo.title,
    template: '%s | Anirudh N Bharadwaj',
  },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: siteMeta.name, url: seo.url }],
  creator: siteMeta.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: seo.url,
    siteName: siteMeta.name,
    title: seo.title,
    description: seo.description,
    images: [{ url: '/images/headshot-color.webp', width: 1000, height: 1250, alt: siteMeta.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    images: ['/images/headshot-color.webp'],
  },
  robots: { index: true, follow: true },
  icons: [
    { rel: 'icon', type: 'image/png', sizes: '32x32', url: '/favicons/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', url: '/favicons/favicon-16x16.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', url: '/favicons/apple-touch-icon.png' },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f5f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1220' },
  ],
};

/** Structured data so search engines read this as a person, not a blog. */
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteMeta.name,
  url: seo.url,
  email: siteMeta.email,
  jobTitle: 'Medical image analysis and computer vision',
  affiliation: { '@type': 'Organization', name: 'University of Central Florida' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Central Florida' },
  sameAs: [siteMeta.github, siteMeta.linkedin],
  knowsAbout: seo.keywords,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <Providers>
          <Preloader />
          <a
            href="#main"
            className="sr-only rounded bg-accent-solid px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
          >
            Skip to content
          </a>
          <Nav />
          {/* clip, not hidden: sections slide in from the side, and hidden would break sticky children */}
          <main id="main" className="overflow-x-clip">{children}</main>
          <Footer />
          <SectionRail />
          <Torch />
          <TerminalDock />
          <Insights />
        </Providers>
        {/* these scripts only exist on Vercel, so mounting them locally just
            produces 404s in the console */}
        {process.env.NODE_ENV === 'production' && process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
