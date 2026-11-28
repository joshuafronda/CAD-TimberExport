'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { PRODUCTS, SPECIES } from '@/lib/timber-data';

interface QuoteRequestFormProps {
  initialCategory?: string;
  initialSpecies?: string;
}

const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)));
const INCOTERMS = ['FOB Port of Vancouver', 'CIF Destination Port', 'CFR Destination Port', 'FCA Mill Reload'];

export default function QuoteRequestForm({
  initialCategory = '',
  initialSpecies = '',
}: QuoteRequestFormProps) {
  const matchedCategory =
    CATEGORIES.find((c) => c.toLowerCase() === initialCategory.toLowerCase()) ||
    CATEGORIES[0];

  const matchedSpecies =
    SPECIES.find(
      (s) =>
        s.slug.toLowerCase() === initialSpecies.toLowerCase() ||
        s.name.toLowerCase() === initialSpecies.toLowerCase()
    )?.name || SPECIES[0].name;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    country: '',
    destinationPort: '',
    productCategory: matchedCategory,
    woodSpecies: matchedSpecies,
    quantity: '',
    incoterms: INCOTERMS[0],
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    dispatchedTo: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'quote',
          ...formData,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to submit your quotation request.');
        return;
      }

      setStatus('success');
      setConfirmation({
        referenceId: data.referenceId,
        dispatchedTo: data.dispatchedTo,
      });
    } catch {
      setStatus('error');
      setErrorMessage('Network error while submitting your inquiry. Please try again.');
    }
  };

  if (status === 'success' && confirmation) {
    return (
      <div className="bg-white border border-[#111916]/12 rounded-xl p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#e8f2ed] text-[#1b4d3e] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#1b4d3e] mb-1">
              Quotation Request Submitted
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#111916]">
              Thank you, {formData.fullName}.
            </h3>
            <p className="mt-2 text-sm text-[#4a5651] leading-relaxed max-w-xl">
              Your export quotation inquiry has been logged and an email notification has been
              dispatched to our Vancouver Export Desk at{' '}
              <span className="font-medium text-[#111916]">{confirmation.dispatchedTo}</span>. A
              senior timber trader will respond within one business day with FOB/CIF vessel pricing
              and mill availability.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-[#f7f8f7] rounded-lg border border-[#111916]/8 text-sm">
              <div>
                <span className="block text-xs text-[#5d6b64]">Reference Number</span>
                <span className="font-mono font-semibold text-[#111916] tabular-nums">
                  {confirmation.referenceId}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#5d6b64]">Selected Species</span>
                <span className="font-medium text-[#111916]">{formData.woodSpecies}</span>
              </div>
              <div>
                <span className="block text-xs text-[#5d6b64]">Requested Volume</span>
                <span className="font-medium text-[#111916]">{formData.quantity}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setConfirmation(null);
                setFormData((prev) => ({ ...prev, quantity: '', message: '' }));
              }}
              className="mt-6 inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#1b4d3e] bg-[#e8f2ed] rounded-md hover:bg-[#dcebe3] transition-colors"
            >
              Submit Another Quote Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#111916]/12 rounded-xl p-6 sm:p-8 lg:p-10 space-y-8"
      noValidate
    >
      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-lg bg-[#fef2f2] border border-[#fecaca] text-[#991b1b] text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Submission Error: </span>
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      {/* Section 1: Customer & Company Details */}
      <div>
        <h2 className="font-display text-xl font-semibold text-[#111916] pb-3 border-b border-[#111916]/10">
          01. Buyer &amp; Company Information
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-fullName" className="block text-sm font-medium text-[#111916] mb-1.5">
              Full Name <span className="text-[#991b1b]">*</span>
            </label>
            <input
              id="quote-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Kenji Takahashi"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-email" className="block text-sm font-medium text-[#111916] mb-1.5">
              Business Email <span className="text-[#991b1b]">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="procurement@pacificbuild.jp"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-companyName" className="block text-sm font-medium text-[#111916] mb-1.5">
              Company Name <span className="text-[#991b1b]">*</span>
            </label>
            <input
              id="quote-companyName"
              name="companyName"
              type="text"
              required
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Pacific Timber Trading Co., Ltd."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-sm font-medium text-[#111916] mb-1.5">
              Telephone / WhatsApp
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+81 3-5555-0142"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-country" className="block text-sm font-medium text-[#111916] mb-1.5">
              Destination Country <span className="text-[#991b1b]">*</span>
            </label>
            <input
              id="quote-country"
              name="country"
              type="text"
              required
              value={formData.country}
              onChange={handleChange}
              placeholder="Japan, Germany, United Arab Emirates..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-destinationPort" className="block text-sm font-medium text-[#111916] mb-1.5">
              Preferred Destination Port
            </label>
            <input
              id="quote-destinationPort"
              name="destinationPort"
              type="text"
              value={formData.destinationPort}
              onChange={handleChange}
              placeholder="Yokohama, Rotterdam, Jebel Ali..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Timber Specifications */}
      <div>
        <h2 className="font-display text-xl font-semibold text-[#111916] pb-3 border-b border-[#111916]/10">
          02. Timber &amp; Volume Specifications
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-productCategory" className="block text-sm font-medium text-[#111916] mb-1.5">
              Product Category <span className="text-[#991b1b]">*</span>
            </label>
            <select
              id="quote-productCategory"
              name="productCategory"
              value={formData.productCategory}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-woodSpecies" className="block text-sm font-medium text-[#111916] mb-1.5">
              Wood Species <span className="text-[#991b1b]">*</span>
            </label>
            <select
              id="quote-woodSpecies"
              name="woodSpecies"
              value={formData.woodSpecies}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            >
              {SPECIES.map((sp) => (
                <option key={sp.slug} value={sp.name}>
                  {sp.name} ({sp.scientificName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-quantity" className="block text-sm font-medium text-[#111916] mb-1.5">
              Quantity Requirements <span className="text-[#991b1b]">*</span>
            </label>
            <input
              id="quote-quantity"
              name="quantity"
              type="text"
              required
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g. 2 × 40ft HC containers (approx. 96 m³)"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="quote-incoterms" className="block text-sm font-medium text-[#111916] mb-1.5">
              Preferred Incoterms
            </label>
            <select
              id="quote-incoterms"
              name="incoterms"
              value={formData.incoterms}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            >
              {INCOTERMS.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="quote-message" className="block text-sm font-medium text-[#111916] mb-1.5">
              Dimensions, Grade &amp; Delivery Notes
            </label>
            <textarea
              id="quote-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Specify required cross-sections, lengths, moisture target (e.g. KD 12%), FSC/PEFC documentation, or target vessel window..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#111916]/20 rounded-md text-[#111916] placeholder:text-[#7e8a84] focus:outline-none focus:ring-2 focus:ring-[#1b4d3e] focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#5d6b64]">
          Direct export email notification will be dispatched to our Vancouver Trade Desk.
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1b4d3e] rounded-md hover:bg-[#13382c] disabled:opacity-60 transition-colors min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Quotation Request</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
