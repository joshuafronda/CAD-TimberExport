import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="font-mono text-xs text-[#1b4d3e] mb-3">404 · Page Not Found</p>
      <h1 className="font-display text-4xl font-semibold text-[#111916] tracking-tight">
        This page could not be found.
      </h1>
      <p className="mt-4 text-base text-[#4a5651] leading-relaxed">
        The timber specification, species sheet, or article you requested may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
        <Link
          href="/products"
          className="px-5 py-2.5 text-sm font-medium text-[#111916] bg-white border border-[#111916]/15 rounded-md hover:bg-[#eef1ef] transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
