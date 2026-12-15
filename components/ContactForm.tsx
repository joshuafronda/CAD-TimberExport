'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    subject: 'General Export Inquiry',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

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
          type: 'contact',
          ...formData,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Unable to send your message.');
        return;
      }

      setStatus('success');
      setReferenceId(data.referenceId);
    } catch {
      setStatus('error');
      setErrorMessage('Network error while sending message. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="card p-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-pills bg-canvas-mist text-ink-black flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-heading font-semibold text-ink-black">
              Message Received
            </h3>
            <p className="mt-2 text-sm text-slate-ink">
              Thank you for contacting Tidemark Timber. Our Vancouver office has received your
              inquiry (Reference{' '}
              <span className="font-semibold text-ink-black">{referenceId}</span>) and
              will reply within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('idle');
                setFormData({
                  fullName: '',
                  email: '',
                  companyName: '',
                  subject: 'General Export Inquiry',
                  message: '',
                });
              }}
              className="pill mt-5"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card p-6 sm:p-8 space-y-5"
      noValidate
    >
      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-pills bg-pure-white border border-danger text-danger text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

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

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="pill pill-submit"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
