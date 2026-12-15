import type { Metadata } from 'next';
import ProductsCatalog from '@/components/ProductsCatalog';
import PageHeader from '@/components/PageHeader';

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
      <PageHeader title="Timber Products Milled to International Grade Standards">
        Filter by product category or search HS codes and dimensions. Each product line links
        directly to compatible Canadian wood species and export quotation forms.
      </PageHeader>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <ProductsCatalog initialCategory={initialCategory} />
      </section>
    </div>
  );
}
