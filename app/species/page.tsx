import type { Metadata } from 'next';
import SpeciesDirectory from '@/components/SpeciesDirectory';

export const metadata: Metadata = {
  title: 'Canadian Wood Species Directory – Softwoods & Hardwoods',
  description:
    'Explore Canadian commercial timber species including Western Red Cedar, Coastal Douglas Fir, Sitka Spruce, Western Hemlock, Sugar Maple, and Yellow Birch.',
};

export default function SpeciesPage() {
  return (
    <div>
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-[#1b4d3e] mb-3">
            Timber Species Reference
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight text-balance max-w-3xl">
            Canadian Wood Species Directory
          </h1>
          <p className="mt-4 text-base text-[#4a5651] leading-relaxed max-w-2xl">
            Compare botanical classifications, kiln-dried densities, Janka hardness ratings, and
            structural or architectural applications across our exported Canadian species.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <SpeciesDirectory />
      </section>
    </div>
  );
}
