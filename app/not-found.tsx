import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-xs text-ink-black mb-3">404 · Page Not Found</p>
      <h1 className="text-heading font-semibold text-ink-black">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-slate-ink">
        The timber specification, species sheet, or article you requested may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="pill"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
        <Link
          href="/products"
          className="pill"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
