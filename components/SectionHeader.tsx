import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <h2 className="mb-6 text-heading font-semibold">
      <Link href={href} className="inline-flex items-center gap-1 hover:underline underline-offset-4">
        {title}
        <ChevronRight className="size-4" strokeWidth={2.5} />
      </Link>
    </h2>
  );
}
