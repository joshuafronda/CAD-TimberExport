import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us – Vancouver Export Desk & Mill Operations',
  description:
    'Contact Boreal Ridge Timber Export Ltd. in Vancouver and Prince George, British Columbia for international lumber trade, documentation, and logistics inquiries.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-white border-b border-[#111916]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <p className="text-xs font-medium text-[#1b4d3e] mb-3">
            Canadian Export Trade Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111916] tracking-tight text-balance max-w-3xl">
            Contact Boreal Ridge Timber
          </h1>
          <p className="mt-4 text-base text-[#4a5651] leading-relaxed max-w-2xl">
            Reach our Vancouver export traders for vessel schedules, EUDR/FSC documentation, or
            general inquiries. Looking for container pricing? Use our dedicated{' '}
            <Link href="/quote" className="font-medium text-[#1b4d3e] underline underline-offset-4">
              Request a Quote
            </Link>{' '}
            form.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#111916]/10 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#111916]">
                  Vancouver Head Office &amp; Export Desk
                </h2>
                <address className="not-italic mt-3 text-sm text-[#4a5651] space-y-1.5 leading-relaxed">
                  <p>Suite 1420, 401 West Georgia Street</p>
                  <p>Vancouver, BC V6B 5A1, Canada</p>
                </address>
              </div>

              <div className="pt-5 border-t border-[#111916]/10 space-y-3 text-sm">
                <div>
                  <span className="block text-xs text-[#5d6b64]">Export Sales &amp; Quotations</span>
                  <a
                    href="mailto:exports@borealridgetimber.ca"
                    className="font-medium text-[#1b4d3e] hover:underline"
                  >
                    exports@borealridgetimber.ca
                  </a>
                </div>
                <div>
                  <span className="block text-xs text-[#5d6b64]">Telephone (Pacific Time)</span>
                  <span className="font-mono font-medium text-[#111916] tabular-nums">
                    +1 (604) 555-0194
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#5d6b64]">Trading Desk Hours</span>
                  <span className="text-[#111916]">Monday – Friday · 07:30 – 17:00 PST/PDT</span>
                </div>
              </div>

              <div className="pt-5 border-t border-[#111916]/10">
                <h3 className="text-sm font-semibold text-[#111916]">
                  Fraser River Reload &amp; Consolidation Yard
                </h3>
                <p className="mt-1.5 text-sm text-[#4a5651] leading-relaxed">
                  11840 Timberland Road, Surrey, BC V3V 3T8 — Direct rail siding and 40ft container
                  stuffing yard serving Deltaport and Centerm marine terminals.
                </p>
              </div>
            </div>

            <div className="bg-[#eef1ef] border border-[#111916]/10 rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-[#111916]">
                Need Formal Container Pricing?
              </h3>
              <p className="mt-1.5 text-sm text-[#4a5651] leading-relaxed">
                Submit species, dimensions, and destination port specifications to receive an FOB or
                CIF pro-forma quotation.
              </p>
              <Link
                href="/quote"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1b4d3e] hover:text-[#13382c]"
              >
                <span>Go to Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
