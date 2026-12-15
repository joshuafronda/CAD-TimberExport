import type { Metadata } from 'next';
import ProductsCatalog from '@/components/ProductsCatalog';
import PageHeader from '@/components/PageHeader';
import { firstParam } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Export Timber Products – Structural Lumber, Clears & Millwork',
  description:
    'Browse Canadian export timber product categories including kiln-dried SPF structural lumber, Western Red Cedar architectural clears, heavy timbers, and ISPM-15 packaging stock.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[]; q?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialCategory = firstParam(params.category);
  const initialQuery = firstParam(params.q);

  return (
    <div>
      <PageHeader title="Timber Products Milled to International Grade Standards">
        Filter by product category or search HS codes and dimensions. Each product line links
        directly to compatible Canadian wood species and export quotation forms.
      </PageHeader>

      <section className="page-container pb-16 lg:pb-20">
        <ProductsCatalog
          key={`${initialCategory}|${initialQuery}`}
          initialCategory={initialCategory}
          initialQuery={initialQuery}
        />
      </section>
    </div>
  );
}
