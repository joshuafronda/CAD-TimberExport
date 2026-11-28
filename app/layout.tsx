import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

// Fonts are bundled in app/fonts (latin, variable weight) so the build
// never has to download them from Google Fonts. Licenses: app/fonts/*-OFL.txt
const fraunces = localFont({
  src: './fonts/fraunces-latin-var.woff2',
  weight: '500 700',
  variable: '--font-display',
  display: 'swap',
  // Serif font: size the fallback against a serif, as next/font/google did.
  adjustFontFallback: 'Times New Roman',
});

const plusJakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin-var.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin-var.woff2',
  weight: '400 600',
  variable: '--font-mono',
  display: 'swap',
});

const rawBaseUrl =
  process.env.APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://borealridgetimber.ca';
const baseUrl = rawBaseUrl.startsWith('http') ? rawBaseUrl : `https://${rawBaseUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Boreal Ridge Timber – Canadian Lumber & Timber Exporter',
    template: '%s | Boreal Ridge Timber',
  },
  description:
    'Exporting FSC and PEFC certified Canadian softwood, Western Red Cedar, Douglas Fir, and kiln-dried hardwood lumber from British Columbia to global ports.',
  openGraph: {
    title: 'Boreal Ridge Timber – Canadian Lumber & Timber Exporter',
    description:
      'Exporting FSC and PEFC certified Canadian softwood, Western Red Cedar, Douglas Fir, and kiln-dried hardwood lumber from British Columbia to global ports.',
    type: 'website',
    siteName: 'Boreal Ridge Timber',
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boreal Ridge Timber – Canadian Lumber & Timber Exporter',
    description:
      'FSC & PEFC certified Canadian structural lumber, Western Red Cedar, and heavy timbers shipped worldwide from Vancouver, BC.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Boreal Ridge Timber Export Ltd.',
    url: baseUrl,
    email: 'exports@borealridgetimber.ca',
    telephone: '+1-604-555-0194',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Suite 1420, 401 West Georgia St',
      addressLocality: 'Vancouver',
      addressRegion: 'BC',
      postalCode: 'V6B 5A1',
      addressCountry: 'CA',
    },
    description:
      'Canadian timber export company supplying kiln-dried structural lumber, architectural Western Red Cedar, and hardwood millwork internationally.',
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#f7f8f7] text-[#111916] min-h-screen flex flex-col"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
