import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import FirebaseAnalytics from '@/components/FirebaseAnalytics';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SITE_URL } from '@/lib/site-url';

// Inter stands in for GT Standard (see src/Design/DESIGN.md.txt). It is bundled so the
// build never has to download it. License: app/fonts/inter-OFL.txt
const inter = localFont({
  src: './fonts/inter-latin-var.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Demo site: keep it out of search results. Also set in firebase.json.
  robots: { index: false, follow: false },
  title: {
    default: 'Tidemark Timber – Canadian Lumber & Timber Exporter',
    template: '%s | Tidemark Timber',
  },
  description:
    'Exporting FSC and PEFC certified Canadian softwood, Western Red Cedar, Douglas Fir, and kiln-dried hardwood lumber from British Columbia to global ports.',
  openGraph: {
    title: 'Tidemark Timber – Canadian Lumber & Timber Exporter',
    description:
      'Exporting FSC and PEFC certified Canadian softwood, Western Red Cedar, Douglas Fir, and kiln-dried hardwood lumber from British Columbia to global ports.',
    type: 'website',
    siteName: 'Tidemark Timber',
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tidemark Timber – Canadian Lumber & Timber Exporter',
    description:
      'FSC & PEFC certified Canadian structural lumber, Western Red Cedar, and heavy timbers shipped worldwide from Vancouver, BC.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Tidemark Timber Export Ltd.',
    url: SITE_URL,
    email: 'exports@tidemarktimber.ca',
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
    <html lang="en" className={inter.variable}>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FirebaseAnalytics />
      </body>
    </html>
  );
}
