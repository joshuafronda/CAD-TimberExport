import type { Metadata } from 'next';
import ProductsCatalog from '@/components/ProductsCatalog';

export const metadata: Metadata = {
  title: 'Export Timber Products – Structural Lumber, Clears & Millwork',
  description:
    'Browse Canadian export timber product categories including kiln-dried SPF structural lumber, Western Red Cedar architectural clears, heavy timbers, and ISPM-15 packaging stock.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params.category || '';

  return (
    <div>
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-[#1b4d3e] mb-3">
            Canadian Export Product Catalog
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight text-balance max-w-3xl">
            Timber Products Milled to International Grade Standards
          </h1>
          <p className="mt-4 text-base text-[#4a5651] leading-relaxed max-w-2xl">
            Filter by product category or search HS codes and dimensions. Each product line links
            directly to compatible Canadian wood species and export quotation forms.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <ProductsCatalog initialCategory={initialCategory} />
      </section>
    </div>
  );
}
