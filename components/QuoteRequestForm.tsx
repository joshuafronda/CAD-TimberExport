'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, SPECIES } from '@/lib/timber-data';
import DemoFormSubmit from './DemoFormSubmit';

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

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-6 sm:p-8 lg:p-10 space-y-8"
    >
      {/* Section 1: Customer & Company Details */}
      <div>
        <h2 className="text-heading font-semibold text-ink-black pb-3 border-b border-faint-border">
          Buyer &amp; Company Information
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-fullName" className="block text-sm font-medium text-ink-black mb-1.5">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              id="quote-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Kenji Takahashi"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-email" className="block text-sm font-medium text-ink-black mb-1.5">
              Business Email <span className="text-danger">*</span>
            </label>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="procurement@pacificbuild.jp"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-companyName" className="block text-sm font-medium text-ink-black mb-1.5">
              Company Name <span className="text-danger">*</span>
            </label>
            <input
              id="quote-companyName"
              name="companyName"
              type="text"
              required
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Pacific Timber Trading Co., Ltd."
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-sm font-medium text-ink-black mb-1.5">
              Telephone / WhatsApp
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+81 3-5555-0142"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-country" className="block text-sm font-medium text-ink-black mb-1.5">
              Destination Country <span className="text-danger">*</span>
            </label>
            <input
              id="quote-country"
              name="country"
              type="text"
              required
              value={formData.country}
              onChange={handleChange}
              placeholder="Japan, Germany, United Arab Emirates..."
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-destinationPort" className="block text-sm font-medium text-ink-black mb-1.5">
              Preferred Destination Port
            </label>
            <input
              id="quote-destinationPort"
              name="destinationPort"
              type="text"
              value={formData.destinationPort}
              onChange={handleChange}
              placeholder="Yokohama, Rotterdam, Jebel Ali..."
              className="field"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Timber Specifications */}
      <div>
        <h2 className="text-heading font-semibold text-ink-black pb-3 border-b border-faint-border">
          Timber &amp; Volume Specifications
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="quote-productCategory" className="block text-sm font-medium text-ink-black mb-1.5">
              Product Category <span className="text-danger">*</span>
            </label>
            <select
              id="quote-productCategory"
              name="productCategory"
              value={formData.productCategory}
              onChange={handleChange}
              className="field"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-woodSpecies" className="block text-sm font-medium text-ink-black mb-1.5">
              Wood Species <span className="text-danger">*</span>
            </label>
            <select
              id="quote-woodSpecies"
              name="woodSpecies"
              value={formData.woodSpecies}
              onChange={handleChange}
              className="field"
            >
              {SPECIES.map((sp) => (
                <option key={sp.slug} value={sp.name}>
                  {sp.name} ({sp.scientificName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quote-quantity" className="block text-sm font-medium text-ink-black mb-1.5">
              Quantity Requirements <span className="text-danger">*</span>
            </label>
            <input
              id="quote-quantity"
              name="quantity"
              type="text"
              required
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g. 2 × 40ft HC containers (approx. 96 m³)"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="quote-incoterms" className="block text-sm font-medium text-ink-black mb-1.5">
              Preferred Incoterms
            </label>
            <select
              id="quote-incoterms"
              name="incoterms"
              value={formData.incoterms}
              onChange={handleChange}
              className="field"
            >
              {INCOTERMS.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="quote-message" className="block text-sm font-medium text-ink-black mb-1.5">
              Dimensions, Grade &amp; Delivery Notes
            </label>
            <textarea
              id="quote-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Specify required cross-sections, lengths, moisture target (e.g. KD 12%), FSC/PEFC documentation, or target vessel window..."
              className="field rounded-pills"
            />
          </div>
        </div>
      </div>

      <DemoFormSubmit label="Submit Quotation Request" submitted={submitted} />
    </form>
  );
}

/** The form, pre-filled from the ?category= and ?species= in the page address. */
export function QuoteRequestFormFromUrl() {
  const params = useSearchParams();
  return (
    <QuoteRequestForm
      key={params.toString()}
      initialCategory={params.get('category') ?? ''}
      initialSpecies={params.get('species') ?? ''}
    />
  );
}
