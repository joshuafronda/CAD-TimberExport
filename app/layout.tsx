import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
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
