import React from 'react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="bg-[#0f1714] text-[#e8ede9] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-2xl font-semibold tracking-tight text-white inline-block"
            >
              Boreal Ridge
            </Link>
            <p className="mt-4 text-sm text-[#b4c0ba] leading-relaxed max-w-md">
              Canadian softwood and hardwood timber exporter supplying kiln-dried structural lumber,
              architectural Western Red Cedar, and heavy timbers from British Columbia to
              international ports.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#95a49c] tracking-wide">
              <span>FSC® Chain of Custody</span>
              <span aria-hidden="true">·</span>
              <span>PEFC Certified</span>
              <span aria-hidden="true">·</span>
              <span>NLGA Graded</span>
              <span aria-hidden="true">·</span>
              <span>ISPM-15 HT</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Company</h2>
            <ul className="space-y-2.5 text-sm text-[#b4c0ba]">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/species" className="hover:text-white transition-colors">
                  Wood Species
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  News &amp; Industry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Export Desk</h2>
            <ul className="space-y-2.5 text-sm text-[#b4c0ba]">
              <li>
                <Link href="/quote" className="hover:text-white transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/products?category=Structural+Lumber" className="hover:text-white transition-colors">
                  Structural SPF
                </Link>
              </li>
              <li>
                <Link href="/species/western-red-cedar" className="hover:text-white transition-colors">
                  Western Red Cedar
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">Vancouver Head Office</h2>
            <address className="not-italic text-sm text-[#b4c0ba] space-y-2 leading-relaxed">
              <p>Suite 1420, 401 West Georgia St</p>
              <p>Vancouver, BC V6B 5A1, Canada</p>
              <p className="pt-1">
                <a
                  href="mailto:exports@borealridgetimber.ca"
                  className="text-white hover:underline"
                >
                  exports@borealridgetimber.ca
                </a>
              </p>
              <p className="tabular-nums">+1 (604) 555-0194</p>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#95a49c]">
          <p>© {new Date().getFullYear()} Boreal Ridge Timber Export Ltd. Registered in British Columbia, Canada.</p>
          <div className="flex items-center gap-6">
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Trade Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
