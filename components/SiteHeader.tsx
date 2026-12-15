'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/species', label: 'Species' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#f7f8f7]/95 backdrop-blur-md border-b border-[#111916]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-[#111916] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4d3e]"
        >
          Tidemark Timber
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#3b4742]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1b4d3e] ${
                  isActive
                    ? 'text-[#111916] font-semibold'
                    : 'hover:text-[#111916]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#1b4d3e]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4d3e]"
          >
            Request Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#111916] hover:bg-[#e8ede9] transition-colors focus-visible:outline-2 focus-visible:outline-[#1b4d3e]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#111916]/10 bg-[#f7f8f7]">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-3 rounded-md text-base font-medium transition-colors ${
                pathname === '/'
                  ? 'bg-[#e8ede9] text-[#111916]'
                  : 'text-[#3b4742] hover:bg-[#eef1ef] hover:text-[#111916]'
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#e8ede9] text-[#111916]'
                      : 'text-[#3b4742] hover:bg-[#eef1ef] hover:text-[#111916]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#111916]/10">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 text-base font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors"
              >
                Request Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
