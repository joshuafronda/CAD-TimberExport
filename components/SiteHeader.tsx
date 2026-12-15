'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Building2,
  FileText,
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

function RailLabel({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute left-full ml-2 px-3 py-1.5 rounded-full bg-ink-black text-pure-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
      {children}
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <nav
        aria-label="Primary"
        className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-16 flex-col items-center gap-2 py-4 bg-pure-white"
      >
        {NAV_LINKS.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`group relative grid place-items-center size-12 rounded-pills hover:bg-canvas-mist ${
                active ? 'bg-canvas-mist' : ''
              }`}
            >
              <Icon className="size-6" strokeWidth={1.75} />
              <RailLabel>{label}</RailLabel>
            </Link>
          );
        })}
        <Link
          href="/quote"
          className="group relative mt-auto grid place-items-center size-12 rounded-pills"
        >
          <span className="grid place-items-center size-8 rounded-full border border-faint-border group-hover:bg-canvas-mist">
            <FileText className="size-4" />
          </span>
          <RailLabel>Request a quote</RailLabel>
        </Link>
      </nav>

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

      <header className="page-container">
        <div className="flex items-center justify-between h-16">
          <Link href="/" onClick={closeMenu} className={pathname === '/' ? 'lg:invisible' : ''}>
            <Wordmark />
          </Link>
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
          <nav aria-label="Mobile" className="lg:hidden card p-2 mb-4">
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
        )}
      </header>
    </>
  );
}
