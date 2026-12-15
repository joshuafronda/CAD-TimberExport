import React from 'react';

interface PageHeaderProps {
  title: string;
  children: React.ReactNode;
}

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <section className="page-container pt-10 pb-8 lg:pt-16">
      <h1 className="text-heading font-semibold text-balance">{title}</h1>
      <p className="mt-2 max-w-2xl text-slate-ink">{children}</p>
    </section>
  );
}
