import type { Metadata } from 'next';
import SpeciesDirectory from '@/components/SpeciesDirectory';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Canadian Wood Species Directory – Softwoods & Hardwoods',
  description:
    'Explore Canadian commercial timber species including Western Red Cedar, Coastal Douglas Fir, Sitka Spruce, Western Hemlock, Sugar Maple, and Yellow Birch.',
};

export default function SpeciesPage() {
  return (
    <div>
      <PageHeader title="Canadian Wood Species Directory">
        Compare botanical classifications, kiln-dried densities, Janka hardness ratings, and
        structural or architectural applications across our exported Canadian species.
      </PageHeader>

      <section className="page-container pb-16 lg:pb-20">
        <SpeciesDirectory />
      </section>
    </div>
  );
}
