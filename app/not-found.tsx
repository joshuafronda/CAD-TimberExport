import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="font-mono text-xs text-forest mb-3">404 · Page Not Found</p>
      <h1 className="font-display text-4xl font-semibold text-ink tracking-tight">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-body leading-relaxed">
        The timber specification, species sheet, or article you requested may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-forest rounded-sm hover:bg-forest-deep transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
        <Link
          href="/products"
          className="px-5 py-2.5 text-sm font-medium text-ink bg-white border border-ink/15 rounded-sm hover:bg-mist transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
