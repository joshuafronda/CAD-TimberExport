import React from 'react';

interface PageHeaderProps {
  title: string;
  children: React.ReactNode;
}

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <section className="bg-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-28 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-end">
        <h1 className="lg:col-span-7 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-balance">
          {title}
        </h1>
        <p className="lg:col-span-5 text-base sm:text-lg text-forest-soft leading-relaxed">
          {children}
        </p>
      </div>
    </section>
  );
}
