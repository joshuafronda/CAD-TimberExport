import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductsCatalog, { ProductsCatalogFromUrl } from '@/components/ProductsCatalog';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Export Timber Products – Structural Lumber, Clears & Millwork',
  description:
    'Browse Canadian export timber product categories including kiln-dried SPF structural lumber, Western Red Cedar architectural clears, heavy timbers, and ISPM-15 packaging stock.',
};

export default function ProductsPage() {
  return (
    <div>
      <PageHeader title="Timber Products Milled to International Grade Standards">
        Filter by product category or search HS codes and dimensions. Each product line links
        directly to compatible Canadian wood species and export quotation forms.
      </PageHeader>

      <section className="page-container pb-16 lg:pb-20">
        <Suspense fallback={<ProductsCatalog />}>
          <ProductsCatalogFromUrl />
        </Suspense>
      </section>
    </div>
  );
}
