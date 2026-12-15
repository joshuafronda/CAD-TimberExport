import React from 'react';
import { AlertCircle, Send } from 'lucide-react';

interface DemoFormSubmitProps {
  label: string;
  submitted: boolean;
}

/** Submit button for the demo site, which has nowhere to send a form. */
export default function DemoFormSubmit({ label, submitted }: DemoFormSubmitProps) {
  return (
    <div className="space-y-4">
      <div role="status">
        {submitted && (
          <p className="flex items-start gap-3 p-4 rounded-pills border border-danger text-danger text-sm">
            <AlertCircle className="size-5 shrink-0" />
            This is a demo site. Your request was not sent and nothing was saved.
          </p>
        )}
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-muted-gray">Demo site: this form does not send anything.</p>
        <button type="submit" className="pill pill-submit">
          <Send className="size-4" />
          {label}
        </button>
      </div>
    </div>
  );
}
