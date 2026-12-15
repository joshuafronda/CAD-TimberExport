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
        <Link href="/quote" className="font-medium text-ink-black underline underline-offset-4">
        Request a Quote
        </Link>{' '}
        form.
      </PageHeader>

      <section className="page-container pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-3">
            <div className="card p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-heading font-semibold text-ink-black">
                  Vancouver Head Office &amp; Export Desk
                </h2>
                <address className="not-italic mt-3 text-sm text-slate-ink space-y-1.5">
                  <p>Suite 1420, 401 West Georgia Street</p>
                  <p>Vancouver, BC V6B 5A1, Canada</p>
                </address>
              </div>

              <div className="pt-5 border-t border-faint-border space-y-3 text-sm">
                <div>
                  <span className="block text-xs text-muted-gray">Export Sales &amp; Quotations</span>
                  <a
                    href="mailto:exports@tidemarktimber.ca"
                    className="font-medium text-ink-black hover:underline"
                  >
                    exports@tidemarktimber.ca
                  </a>
                </div>
                <div>
                  <span className="block text-xs text-muted-gray">Telephone (Pacific Time)</span>
                  <span className="font-medium text-ink-black tabular-nums">
                    +1 (604) 555-0194
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-muted-gray">Trading Desk Hours</span>
                  <span className="text-ink-black">Monday – Friday · 07:30 – 17:00 PST/PDT</span>
                </div>
              </div>

              <div className="pt-5 border-t border-faint-border">
                <h3 className="text-sm font-semibold text-ink-black">
                  Fraser River Reload &amp; Consolidation Yard
                </h3>
                <p className="mt-1.5 text-sm text-slate-ink">
                  11840 Timberland Road, Surrey, BC V3V 3T8 — Direct rail siding and 40ft container
                  stuffing yard serving Deltaport and Centerm marine terminals.
                </p>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-base font-semibold text-ink-black">
                Need Formal Container Pricing?
              </h3>
              <p className="mt-1.5 text-sm text-slate-ink">
                Submit species, dimensions, and destination port specifications to receive an FOB or
                CIF pro-forma quotation.
              </p>
              <Link
                href="/quote"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-black hover:underline"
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
