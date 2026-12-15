'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  House,
  Mail,
  Menu,
  Newspaper,
  Package,
  TreePine,
  X,
} from 'lucide-react';
import Wordmark from './Wordmark';

const NAV_LINKS = [
  { href: '/', label: 'Home', icon: House },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/species', label: 'Species', icon: TreePine },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/about', label: 'About', icon: Building2 },
  { href: '/contact', label: 'Contact', icon: Mail },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <Link
        href="/quote"
        onClick={closeMenu}
        className="flex items-center justify-center gap-3 min-h-12 px-3 bg-ink-black text-pure-white focus-visible:-outline-offset-4 focus-visible:outline-pure-white"
      >
        <span className="text-sm">Request an export quote</span>
        <span className="hidden sm:inline text-xs text-cool-stone">
          FOB Vancouver or CIF, within one business day
        </span>
        <ArrowRight className="size-4" />
      </Link>

      <header className="sticky top-0 z-40 bg-canvas-mist">
        <div className="page-container flex items-center justify-between h-16 lg:h-20">
          <Link href="/" onClick={closeMenu}>
            <Wordmark />
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center min-h-11 px-4 rounded-full hover:bg-pure-white ${
                    active ? 'bg-pure-white font-semibold' : ''
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden lg:block">
            <Link href="/quote" className="pill">
              Request a quote
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden grid place-items-center size-12 -mr-2 rounded-pills cursor-pointer"
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="page-container lg:hidden pb-4">
            <nav aria-label="Mobile" className="card p-2">
              {NAV_LINKS.map(({ href, label, icon: Icon }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 min-h-12 px-4 rounded-pills ${
                      active ? 'bg-canvas-mist' : ''
                    }`}
                  >
                    <Icon className="size-5" />
                    {label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
