import React from 'react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="bg-ink-black text-pure-white">
      <div className="page-container py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-pure-white/15">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="text-heading font-semibold text-pure-white inline-block"
            >
              Tidemark Timber
            </Link>
            <p className="mt-4 text-sm text-cool-stone max-w-md">
              Canadian softwood and hardwood timber exporter supplying kiln-dried structural lumber,
              architectural Western Red Cedar, and heavy timbers from British Columbia to
              international ports.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-cool-stone">
              <span>FSC® Chain of Custody</span>
              <span>PEFC Certified</span>
              <span>NLGA Graded</span>
              <span>ISPM-15 HT</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-pure-white mb-4">Company</h2>
            <ul className="space-y-2.5 text-sm text-cool-stone">
              <li>
                <Link href="/about" className="hover:text-pure-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-pure-white">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/species" className="hover:text-pure-white">
                  Wood Species
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-pure-white">
                  News &amp; Industry
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-pure-white mb-4">Export Desk</h2>
            <ul className="space-y-2.5 text-sm text-cool-stone">
              <li>
                <Link href="/quote" className="hover:text-pure-white">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-pure-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/products?category=Structural+Lumber" className="hover:text-pure-white">
                  Structural SPF
                </Link>
              </li>
              <li>
                <Link href="/species/western-red-cedar" className="hover:text-pure-white">
                  Western Red Cedar
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-pure-white mb-4">Vancouver Head Office</h2>
            <address className="not-italic text-sm text-cool-stone space-y-2">
              <p>Suite 1420, 401 West Georgia St</p>
              <p>Vancouver, BC V6B 5A1, Canada</p>
              <p className="pt-1">
                <a
                  href="mailto:exports@tidemarktimber.ca"
                  className="text-pure-white hover:underline"
                >
                  exports@tidemarktimber.ca
                </a>
              </p>
              <p className="tabular-nums">+1 (604) 555-0194</p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cool-stone">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Tidemark Timber Export Ltd. Registered in British Columbia, Canada.</p>
            <p>Demo site. Company details, figures and contact information are samples.</p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/sitemap.xml" className="hover:text-pure-white">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-pure-white">
              Trade Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
