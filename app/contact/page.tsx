import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Contact Us – Vancouver Export Desk & Mill Operations',
  description:
    'Contact Tidemark Timber Export Ltd. in Vancouver and Prince George, British Columbia for international lumber trade, documentation, and logistics inquiries.',
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader title="Contact Tidemark Timber">
        Reach our Vancouver export traders for vessel schedules, EUDR/FSC documentation, or
        general inquiries. Looking for container pricing? Use our dedicated{' '}
        <Link href="/quote" className="font-medium text-white underline underline-offset-4">
        Request a Quote
        </Link>{' '}
        form.
      </PageHeader>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-ink/10 rounded-sm p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Vancouver Head Office &amp; Export Desk
                </h2>
                <address className="not-italic mt-3 text-sm text-body space-y-1.5 leading-relaxed">
                  <p>Suite 1420, 401 West Georgia Street</p>
                  <p>Vancouver, BC V6B 5A1, Canada</p>
                </address>
              </div>

              <div className="pt-5 border-t border-ink/10 space-y-3 text-sm">
                <div>
                  <span className="block text-xs text-muted">Export Sales &amp; Quotations</span>
                  <a
                    href="mailto:exports@tidemarktimber.ca"
                    className="font-medium text-forest hover:underline"
                  >
                    exports@tidemarktimber.ca
                  </a>
                </div>
                <div>
                  <span className="block text-xs text-muted">Telephone (Pacific Time)</span>
                  <span className="font-mono font-medium text-ink tabular-nums">
                    +1 (604) 555-0194
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-muted">Trading Desk Hours</span>
                  <span className="text-ink">Monday – Friday · 07:30 – 17:00 PST/PDT</span>
                </div>
              </div>

              <div className="pt-5 border-t border-ink/10">
                <h3 className="text-sm font-semibold text-ink">
                  Fraser River Reload &amp; Consolidation Yard
                </h3>
                <p className="mt-1.5 text-sm text-body leading-relaxed">
                  11840 Timberland Road, Surrey, BC V3V 3T8 — Direct rail siding and 40ft container
                  stuffing yard serving Deltaport and Centerm marine terminals.
                </p>
              </div>
            </div>

            <div className="bg-mist border border-ink/10 rounded-sm p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                Need Formal Container Pricing?
              </h3>
              <p className="mt-1.5 text-sm text-body leading-relaxed">
                Submit species, dimensions, and destination port specifications to receive an FOB or
                CIF pro-forma quotation.
              </p>
              <Link
                href="/quote"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-forest-deep"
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
