import React from 'react';
import { ArrowRight } from 'lucide-react';

type SearchPillProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className' | 'type'> & {
  'aria-label': string;
};

/** Search input with the violet submit button. Place it inside a form. */
export default function SearchPill(inputProps: SearchPillProps) {
  return (
    <div className="flex items-center gap-2 w-full p-1 pl-5 bg-pure-white border border-ink-black/10 rounded-full focus-within:outline-2 focus-within:outline-ink-black">
      <input
        type="search"
        className="flex-1 min-w-0 min-h-12 bg-transparent placeholder:text-muted-gray focus:outline-none"
        {...inputProps}
      />
      <button
        type="submit"
        aria-label="Search"
        className="grid place-items-center size-12 shrink-0 rounded-full bg-shop-violet text-pure-white shadow-violet cursor-pointer"
      >
        <ArrowRight className="size-5" />
      </button>
    </div>
  );
}
