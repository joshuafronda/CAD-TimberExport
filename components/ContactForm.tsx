'use client';

import React, { useState } from 'react';
import DemoFormSubmit from './DemoFormSubmit';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    subject: 'General Export Inquiry',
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
      className="card p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink-black mb-1.5">
            Full Name <span className="text-danger">*</span>
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="field"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink-black mb-1.5">
            Email Address <span className="text-danger">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-ink-black mb-1.5">
            Company / Organization
          </label>
          <input
            id="contact-company"
            name="companyName"
            type="text"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Optional"
            className="field"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-ink-black mb-1.5">
            Inquiry Topic
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="field"
          >
            <option value="General Export Inquiry">General Export Inquiry</option>
            <option value="Port Logistics & Freight">Port Logistics &amp; Freight</option>
            <option value="FSC / PEFC & EUDR Documentation">FSC / PEFC &amp; EUDR Documentation</option>
            <option value="Mill Partnerships">Mill Partnerships</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink-black mb-1.5">
          Message <span className="text-danger">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="How can our Canadian timber export team assist you?"
          className="field rounded-pills"
        />
      </div>

      <DemoFormSubmit label="Send Message" submitted={submitted} />
    </form>
  );
}
